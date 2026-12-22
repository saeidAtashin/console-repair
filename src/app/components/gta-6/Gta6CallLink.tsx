"use client";

import type { ReactNode } from "react";
import { useEffect, useId, useState } from "react";
import { usePathname } from "next/navigation";
import { Copy, Phone, X } from "lucide-react";

import { trackEvent } from "@/lib/analytics";
import { SITE_PHONE_DISPLAY, SITE_TEL_HREF } from "@/lib/seo/site";

type Props = {
  children: ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "ghost";
  showNumber?: boolean;
};

const VARIANT_CLASS = {
  primary:
    "bg-linear-to-l from-fuchsia-500 via-pink-500 to-orange-400 text-white shadow-[0_10px_30px_-12px_rgba(236,72,153,0.7)] hover:brightness-110",
  secondary:
    "border border-white/20 bg-white/5 text-white hover:border-fuchsia-300/50 hover:bg-white/10",
  ghost:
    "border border-white/10 bg-black/30 text-zinc-100 hover:border-orange-300/40 hover:bg-white/5",
} as const;

function canPlacePhoneCall() {
  if (typeof window === "undefined") return true;
  return (
    window.matchMedia("(pointer: coarse)").matches ||
    /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)
  );
}

function startPhoneCall() {
  window.location.assign(SITE_TEL_HREF);
}

export default function Gta6CallLink({
  children,
  className = "",
  variant = "primary",
  showNumber = true,
}: Props) {
  const pathname = usePathname();
  const titleId = useId();
  const [sheetOpen, setSheetOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!sheetOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSheetOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [sheetOpen]);

  return (
    <>
      <a
        href={SITE_TEL_HREF}
        aria-label={`تماس با فیکس بازی، ${SITE_PHONE_DISPLAY}`}
        className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-extrabold transition duration-300 ${VARIANT_CLASS[variant]} ${className}`}
        onClick={(event) => {
          trackEvent("phone_click", { page_path: pathname });

          if (canPlacePhoneCall()) {
            event.preventDefault();
            startPhoneCall();
            return;
          }

          event.preventDefault();
          setSheetOpen(true);
        }}
      >
        <Phone className="h-4 w-4 shrink-0" aria-hidden />
        <span className="flex flex-col items-center leading-tight">
          <span>{children}</span>
          {showNumber ? (
            <span className="mt-0.5 text-xs font-bold tracking-wide opacity-90">
              {SITE_PHONE_DISPLAY}
            </span>
          ) : null}
        </span>
      </a>

      {sheetOpen ? (
        <div
          className="fixed inset-0 z-[100] flex items-end justify-center bg-black/70 p-4 sm:items-center"
          role="presentation"
          onClick={() => setSheetOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="w-full max-w-md rounded-[28px] border border-white/10 bg-[#120b18] p-6 text-white shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-bold text-fuchsia-300">تماس مستقیم</p>
                <h2 id={titleId} className="mt-1 text-2xl font-black">
                  استعلام قیمت و تخفیف
                </h2>
              </div>
              <button
                type="button"
                className="rounded-full border border-white/10 p-2 text-zinc-300"
                aria-label="بستن"
                onClick={() => setSheetOpen(false)}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-7 text-zinc-400">
              برای اعلام قیمت و شرایط نصب GTA 6 با این شماره تماس بگیرید.
            </p>
            <a
              href={SITE_TEL_HREF}
              className="mt-5 flex min-h-14 items-center justify-center gap-2 rounded-full bg-linear-to-l from-fuchsia-500 to-orange-400 text-lg font-black"
              onClick={() => trackEvent("phone_click", { page_path: pathname })}
            >
              <Phone className="h-5 w-5" aria-hidden />
              {SITE_PHONE_DISPLAY}
            </a>
            <button
              type="button"
              className="mt-3 flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-white/15 text-sm font-bold"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(SITE_PHONE_DISPLAY);
                  setCopied(true);
                  window.setTimeout(() => setCopied(false), 1500);
                } catch {
                  setCopied(false);
                }
              }}
            >
              <Copy className="h-4 w-4" aria-hidden />
              {copied ? "شماره کپی شد" : "کپی شماره تماس"}
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}
