export const SITE_BRAND = "فیکس‌بازی";
export const SITE_NAME = "فیکس‌بازی | fix bazi";
export const SITE_TAGLINE =
  "fix bazi (فیکس‌بازی) - تعمیر تخصصی پلی‌استیشن و ایکس‌باکس با گارانتی و قطعات اورجینال";
export const SITE_LOCALE = "fa_IR";
/** Default social preview — use a real 1200×630 asset at /og.jpg when available. */
export const DEFAULT_OG_IMAGE = "/images/ps5-repair.webp";
export const SITE_PHONE = "+989126497213";
export const SITE_PHONE_DISPLAY = "09126497213";
export const SITE_TEL_HREF = `tel:${SITE_PHONE}`;
export const SITE_WHATSAPP_NUMBER = SITE_PHONE.replace(/^\+/, "");
export const SITE_WHATSAPP_URL = `https://wa.me/${SITE_WHATSAPP_NUMBER}`;
export const SITE_ADDRESS_DISPLAY =
  "تهران میدان امام خمینی پاساژ لباف طبقه سوم مغازه هنو الکترونیک";
export const SITE_ADDRESS = {
  streetAddress: "میدان امام خمینی، پاساژ لباف، طبقه سوم، مغازه هنو الکترونیک",
  addressLocality: "تهران",
  addressRegion: "تهران",
  addressCountry: "IR",
};
export const SITE_AREAS_SERVED = [
  { "@type": "City" as const, name: "تهران" },
  { "@type": "AdministrativeArea" as const, name: "استان تهران" },
];

export function getSiteUrl(): string {
  const url =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://fixbazi.ir";
  return url.replace(/\/$/, "");
}

export function absoluteUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${getSiteUrl()}${normalized}`;
}
