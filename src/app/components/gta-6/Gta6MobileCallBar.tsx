"use client";

import { usePathname } from "next/navigation";
import { Phone } from "lucide-react";

import { trackEvent } from "@/lib/analytics";
import { SITE_PHONE_DISPLAY, SITE_TEL_HREF } from "@/lib/seo/site";

export default function Gta6MobileCallBar() {
  const pathname = usePathname();

  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-90 border-t border-fuchsia-300/20 bg-[#0b0712]/95 p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] backdrop-blur-xl lg:hidden">
        <a
          href={SITE_TEL_HREF}
          aria-label={`استعلام قیمت و تخفیف، تماس با ${SITE_PHONE_DISPLAY}`}
          className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-linear-to-l from-fuchsia-500 via-pink-500 to-orange-400 text-sm font-extrabold text-white"
          onClick={(event) => {
            trackEvent("phone_click", { page_path: pathname });
            event.preventDefault();
            window.location.assign(SITE_TEL_HREF);
          }}
        >
          <Phone className="h-4 w-4" aria-hidden />
          <span>استعلام قیمت و تخفیف · {SITE_PHONE_DISPLAY}</span>
        </a>
      </div>
      <div
        className="h-[calc(4.5rem+env(safe-area-inset-bottom))] lg:hidden"
        aria-hidden
      />
    </>
  );
}
