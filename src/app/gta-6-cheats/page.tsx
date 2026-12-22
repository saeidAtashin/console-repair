import Link from "next/link";

import PageShell from "@/app/components/seo/PageShell";
import { cheatHubPath } from "@/lib/blog-cheats-paths";
import {
  GTA6_CHEATS_PATH,
  GTA6_INSTALL_PATH,
} from "@/lib/gta-6-installation";
import { createPageMetadata } from "@/lib/seo/metadata";

const TITLE = "چیت‌ها و رمزهای GTA 6";
const DESCRIPTION =
  "صفحه راهنمای چیت‌ها و رمزهای GTA 6 به‌زودی تکمیل می‌شود. برای نصب بازی روی PS5 و Xbox به صفحه نصب GTA 6 سر بزنید.";

export const metadata = createPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: GTA6_CHEATS_PATH,
  noIndex: true,
});

export default function Gta6CheatsPage() {
  return (
    <main className="min-h-screen bg-[#07060b] pt-24 text-white">
      <PageShell
        currentPath={GTA6_CHEATS_PATH}
        breadcrumbs={[
          { label: "خانه", href: "/" },
          { label: "نصب GTA 6", href: GTA6_INSTALL_PATH },
          { label: "چیت GTA 6" },
        ]}
        containerClassName="mx-auto max-w-3xl px-4 sm:px-6"
        className="mx-auto max-w-3xl px-4 pb-16 sm:px-6"
      >
        <h1 className="text-3xl font-black sm:text-4xl">
          راهنمای چیت‌ها و رمزهای GTA 6
        </h1>
        <p className="mt-4 leading-8 text-zinc-300">
          فهرست کامل رمزها و چیت‌های GTA 6 هنوز منتشر نشده است. این صفحه به‌زودی
          با راهنمای بررسی‌شده تکمیل می‌شود. تا آن زمان می‌توانید برای نصب بازی
          روی کنسول اقدام کنید یا راهنماهای فعلی سایت را ببینید.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href={GTA6_INSTALL_PATH}
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-linear-to-l from-fuchsia-500 to-orange-400 px-6 py-3 text-sm font-extrabold text-white"
          >
            بازگشت به نصب GTA 6
          </Link>
          <Link
            href={cheatHubPath()}
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/15 px-6 py-3 text-sm font-extrabold text-white"
          >
            مشاهده راهنماهای چیت فعلی
          </Link>
        </div>
      </PageShell>
    </main>
  );
}
