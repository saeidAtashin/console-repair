import type { ConsoleId } from "@/lib/console-catalog";
import { consoleIdFromDeviceName } from "@/lib/repair-links";
import {
  CONFIDENCE_LABELS,
  MODE_LABELS,
  SEVERITY_LABELS,
} from "./copy";
import { evaluate, resolveDevice } from "./engine";
import type { DiagnosisCatalog, DiagnosisSession } from "./types";

export type DiagnosisTransfer = {
  consoleBrand: string;
  consoleFamily: string;
  consoleModel: string;
  variant?: string;
  problemCategory: string;
  problem: string;
  symptoms: string[];
  answers: DiagnosisSession["answers"];
  diagnosisResult: string;
  confidence: string;
  recommendedService?: string;
  consoleId?: ConsoleId;
  description: string;
};

function mapConsoleId(
  catalog: DiagnosisCatalog,
  familyId?: string,
): ConsoleId | undefined {
  return catalog.families.find((family) => family.id === familyId)?.repairConsoleId;
}

export function buildDiagnosisTransfer(
  session: DiagnosisSession,
  catalog: DiagnosisCatalog,
): DiagnosisTransfer {
  const result = evaluate(session, catalog);
  const device = resolveDevice(session, catalog);
  const diagnosisResult = result.likelyCauses
    .map((cause) => `${cause.label}: ${cause.summary}`)
    .join("\n");

  const lines = [
    "--- نتیجه عیب‌یابی فیکس‌بازی ---",
    `دستگاه: ${result.consoleModel}${result.variant ? ` / ${result.variant}` : ""}`,
    `خانواده: ${result.consoleFamily}`,
    `مشکل: ${result.problemCategory} / ${result.problem}`,
    "",
    "علائم:",
    ...(result.symptoms.length
      ? result.symptoms.map((line) => `- ${line}`)
      : ["- ثبت نشده"]),
    "",
    "احتمال علت:",
    diagnosisResult || "- نیازمند بررسی تخصصی",
    `اطمینان: ${CONFIDENCE_LABELS[result.confidence]}`,
    `شدت: ${SEVERITY_LABELS[result.severity]}`,
    `اقدام: ${result.actionLabel}`,
    session.mode ? `مسیر بررسی: ${MODE_LABELS[session.mode]}` : "",
    result.service ? `سرویس پیشنهادی: ${result.service.label}` : "",
    result.warning ? `هشدار: ${result.warning}` : "",
    "",
    result.disclaimer,
  ].filter(Boolean);

  return {
    consoleBrand: result.consoleBrand,
    consoleFamily: result.consoleFamily,
    consoleModel: result.consoleModel,
    variant: result.variant,
    problemCategory: result.problemCategory,
    problem: result.problem,
    symptoms: result.symptoms,
    answers: session.answers,
    diagnosisResult,
    confidence: result.confidence,
    recommendedService: result.service?.label,
    consoleId: mapConsoleId(catalog, device?.familyId),
    description: lines.join("\n"),
  };
}

function normalizeHint(value: string): string {
  return value.toLowerCase().replace(/[\s_-]+/g, "");
}

const MODEL_DEVICE_NAMES: Record<string, string[]> = {
  ps5: ["PlayStation 5", "ps5"],
  "ps5-slim": ["PlayStation 5 Slim", "ps5 slim", "ps5slim"],
  "ps5-pro": ["PlayStation 5 Pro", "ps5 pro", "ps5pro"],
  ps4: ["PlayStation 4", "ps4"],
  "ps4-slim": ["PlayStation 4 Slim", "ps4 slim", "ps4slim"],
  "ps4-pro": ["PlayStation 4 Pro", "ps4 pro", "ps4pro"],
  "xbox-series-x": ["Xbox Series X", "xbox series x"],
  "xbox-series-s": ["Xbox Series S", "xbox series s"],
  "xbox-one": ["Xbox One", "xboxone"],
  "xbox-one-s": ["Xbox One S", "xbox one s"],
  "xbox-one-x": ["Xbox One X", "xbox one x"],
  switch: ["Nintendo Switch"],
  "switch-oled": ["Nintendo Switch OLED"],
  "switch-lite": ["Nintendo Switch Lite"],
  dualsense: ["DualSense"],
  "dualshock-4": ["DualShock 4"],
  "xbox-wireless": ["Xbox Wireless Controller"],
  "joy-con": ["Joy-Con", "Nintendo Switch Joy-Con"],
};

const FAMILY_BASE_DEVICE_NAMES: Record<string, string[]> = {
  "playstation-5": ["PlayStation 5", "ps5"],
  "playstation-4": ["PlayStation 4", "ps4"],
  "xbox-series": ["Xbox Series X", "Xbox Series S", "xbox1"],
  "xbox-one": ["Xbox One", "xboxone"],
  "nintendo-switch": ["Nintendo Switch"],
  dualsense: ["DualSense"],
  "dualshock-4": ["DualShock 4"],
  "xbox-wireless": ["Xbox Wireless Controller"],
  "joy-con": ["Joy-Con"],
};

function findDeviceByNames(
  devices: { id: number; name: string }[],
  names: string[],
): { id: number; name: string } | undefined {
  const wanted = new Set(names.map(normalizeHint).filter(Boolean));
  return devices.find((device) => wanted.has(normalizeHint(device.name)));
}

function expandModelHints(modelLabel?: string, modelId?: string): string[] {
  const hints = [modelLabel, modelId].filter(
    (hint): hint is string => Boolean(hint),
  );
  const mapped = modelId ? MODEL_DEVICE_NAMES[modelId] : undefined;
  if (mapped) hints.push(...mapped);

  const playstationLabel = modelLabel
    ?.replace(/^ps5\b/i, "PlayStation 5")
    .replace(/^ps4\b/i, "PlayStation 4");
  if (playstationLabel && playstationLabel !== modelLabel) {
    hints.push(playstationLabel);
  }

  return hints;
}

function inferredConsoleId(deviceName: string): ConsoleId | undefined {
  const mapped = consoleIdFromDeviceName(deviceName);
  if (mapped) return mapped;

  const compact = normalizeHint(deviceName);
  const lower = deviceName.toLowerCase();
  if (
    compact.includes("playstation5") ||
    compact.includes("ps5") ||
    /play\s*station\s*5/.test(lower)
  ) {
    return "ps5";
  }
  if (
    compact.includes("playstation4") ||
    compact.includes("ps4") ||
    /play\s*station\s*4/.test(lower)
  ) {
    return "ps4";
  }
  if (compact.includes("xbox")) return "xbox";
  return undefined;
}

export function matchDeviceForDiagnosis(
  devices: { id: number; name: string }[],
  catalog: DiagnosisCatalog,
  session: DiagnosisSession,
): { id: number; name: string } | undefined {
  if (devices.length === 0) return undefined;

  const family = catalog.families.find((item) => item.id === session.familyId);
  const model = catalog.models.find((item) => item.id === session.modelId);

  if (model && !model.unknown) {
    const exact = findDeviceByNames(
      devices,
      MODEL_DEVICE_NAMES[model.id] ?? expandModelHints(model.label, model.id),
    );
    if (exact) return exact;
  } else if (session.familyId) {
    const familyBase = findDeviceByNames(
      devices,
      FAMILY_BASE_DEVICE_NAMES[session.familyId] ?? [],
    );
    if (familyBase) return familyBase;
  }

  const hints = [
    ...(family?.apiHints ?? []),
    family?.label,
    ...expandModelHints(model?.label, model?.id),
    session.familyId,
    session.modelId,
  ].filter((hint): hint is string => Boolean(hint));

  const scored = devices.map((device) => {
    const compact = normalizeHint(device.name);
    let score = 0;

    const inferred = inferredConsoleId(device.name);
    if (family?.repairConsoleId && inferred === family.repairConsoleId) {
      score += 12;
    }

    for (const hint of hints) {
      const needle = normalizeHint(hint);
      if (!needle) continue;
      if (compact === needle) {
        score += 24;
      } else if (compact.includes(needle)) {
        score += needle.length > 8 ? 6 : 4;
      }
    }

    return { device, score };
  });

  scored.sort((a, b) => b.score - a.score);
  if ((scored[0]?.score ?? 0) > 0) return scored[0].device;
  return devices[0];
}

export function matchProblemTypeForDiagnosis(
  types: { id: number; name: string }[],
  catalog: DiagnosisCatalog,
  session: DiagnosisSession,
): { id: number; name: string } | undefined {
  const hints =
    catalog.categories.find((category) => category.id === session.categoryId)
      ?.apiHints ?? [];
  if (hints.length === 0) return types[0];

  const scored = types.map((type) => {
    const name = type.name.toLowerCase();
    const score = hints.reduce(
      (sum, hint) => (name.includes(hint.toLowerCase()) ? sum + 1 : sum),
      0,
    );
    return { type, score };
  });
  scored.sort((a, b) => b.score - a.score);
  return (scored[0]?.score ?? 0) > 0 ? scored[0].type : types[0];
}

export function appendRepairDetails(
  diagnosisDescription: string,
  extra: {
    city?: string;
    delivery?: string;
    notes?: string;
    hasPhoto?: boolean;
    hasVideo?: boolean;
  },
): string {
  const extras = [
    extra.city ? `شهر: ${extra.city}` : "",
    extra.delivery ? `روش تحویل: ${extra.delivery}` : "",
    extra.notes ? `توضیحات اضافه: ${extra.notes}` : "",
    extra.hasPhoto ? "عکس: ضمیمه شده (در مرورگر انتخاب شد)" : "",
    extra.hasVideo ? "ویدئو: ضمیمه شده (در مرورگر انتخاب شد)" : "",
  ].filter(Boolean);

  if (extras.length === 0) return diagnosisDescription;
  return `${diagnosisDescription}\n\n--- اطلاعات درخواست ---\n${extras.join("\n")}`;
}
