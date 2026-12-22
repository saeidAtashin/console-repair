import { getAuthToken } from "@/lib/auth-storage";

const DEFAULT_SERVER_API_BASE_URL = "https://api.k3isonfire.ir/api/v1";
const BROWSER_API_BASE_URL = "/api/v1";
const DEFAULT_TENANT_ID = "fix-bazi";

function normalizeBaseUrl(baseUrl: string): string {
  return baseUrl.endsWith("/") ? baseUrl.slice(0, -1) : baseUrl;
}

export function getApiBaseUrl(): string {
  const configured = process.env.NEXT_PUBLIC_API_BASE_URL?.trim();
  if (configured) {
    return normalizeBaseUrl(configured);
  }

  if (typeof window !== "undefined") {
    return BROWSER_API_BASE_URL;
  }

  return normalizeBaseUrl(
    process.env.API_BASE_URL?.trim() || DEFAULT_SERVER_API_BASE_URL,
  );
}

export function getTenantId(): string {
  return process.env.NEXT_PUBLIC_API_TENANT_ID?.trim() || DEFAULT_TENANT_ID;
}

function buildUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) {
    return path;
  }

  const cleanedPath = path.startsWith("/") ? path : `/${path}`;
  return `${getApiBaseUrl()}${cleanedPath}`;
}

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

function formatApiErrorMessage(payload: unknown, status: number): string {
  if (!payload || typeof payload !== "object") {
    return `Request failed with status ${status}`;
  }

  const record = payload as { message?: unknown; details?: unknown };
  const detailMessages = Array.isArray(record.details)
    ? record.details
        .map((item) => {
          if (!item || typeof item !== "object") return null;
          const message = (item as { message?: unknown }).message;
          return typeof message === "string" && message.trim()
            ? message.trim()
            : null;
        })
        .filter((item): item is string => Boolean(item))
    : [];

  if (detailMessages.length > 0) {
    return detailMessages.join(" ");
  }

  if (typeof record.message === "string" && record.message.trim()) {
    return record.message;
  }

  return `Request failed with status ${status}`;
}

type ApiRequestOptions = Omit<RequestInit, "headers"> & {
  headers?: HeadersInit;
  auth?: boolean;
  next?: { revalidate?: number | false; tags?: string[] };
};

export async function apiRequest<T = unknown>(
  path: string,
  options: ApiRequestOptions = {},
): Promise<T> {
  const { auth = true, signal: userSignal, ...requestOptions } = options;
  const headers = new Headers(requestOptions.headers ?? {});
  headers.set("X-Tenant-ID", getTenantId());
  const token = auth ? getAuthToken() : null;

  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const timeoutSignal = AbortSignal.timeout(15_000);
  const signal = userSignal
    ? AbortSignal.any([userSignal, timeoutSignal])
    : timeoutSignal;

  const response = await fetch(buildUrl(path), {
    ...requestOptions,
    headers,
    signal,
  });

  let payload: unknown = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }

  if (!response.ok) {
    throw new ApiError(formatApiErrorMessage(payload, response.status), response.status);
  }

  return payload as T;
}
