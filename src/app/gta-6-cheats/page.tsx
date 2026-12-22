import Image from "next/image";
import Link from "next/link";

import Gta6CopyCode from "@/app/components/gta-6/Gta6CopyCode";
import PageShell from "@/app/components/seo/PageShell";
import {
  GTA6_CHEAT_FAQS,
  GTA6_CHEAT_GROUPS,
  GTA6_CHEATS_DESCRIPTION,
  GTA6_CHEATS_TITLE,
  formatGta6CheatCode,
  getAllGta6Cheats,
} from "@/lib/gta-6-cheats";
import {
  GTA6_CHEATS_PATH,
  GTA6_IMAGES,
  GTA6_INSTALL_PATH,
} from "@/lib/gta-6-installation";
import { faqPageJsonLd, howToJsonLd, webPageJsonLd } from "@/lib/seo/jsonld";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: GTA6_CHEATS_TITLE,
  description: GTA6_CHEATS_DESCRIPTION,
  path: GTA6_CHEATS_PATH,
  ogImage: GTA6_IMAGES.og,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  keywords: [
    "چیت GTA 6",
    "رمز GTA 6",
    "کد تقلب GTA 6",
    "چیت GTA 6 PS5",
    "چیت GTA 6 Xbox",
  ],
});

export default function Gta6CheatsPage() {
  const cheatCount = getAllGta6Cheats().length;

  return (
    <main className="min-h-screen bg-[#07060b] text-white">
      <PageShell
        currentPath={GTA6_CHEATS_PATH}
        breadcrumbs={[
          { label: "خانه", href: "/" },
          { label: "نصب GTA 6", href: GTA6_INSTALL_PATH },
          { label: "چیت GTA 6" },
        ]}
        jsonLd={[
          webPageJsonLd({
            name: GTA6_CHEATS_TITLE,
            description: GTA6_CHEATS_DESCRIPTION,
            path: GTA6_CHEATS_PATH,
          }),
          faqPageJsonLd([...GTA6_CHEAT_FAQS]),
          howToJsonLd({
            name: "نحوه وارد کردن چیت GTA 6",
            description: "فعال‌سازی رمزهای GTA 6 روی PS5 و Xbox بعد از اتمام داستان",
            path: GTA6_CHEATS_PATH,
            steps: [
              "داستان اصلی GTA 6 را تمام کنید.",
              "چالش مربوط به همان چیت را انجام دهید تا کد در منوی Cheats باز شود.",
              "در حالت آزاد، D-pad بالا را بزنید تا تلفن باز شود.",
              "روی PS5 دکمه‌های L1 و R1 و روی Xbox دکمه‌های LB و RB را نگه دارید.",
              "ترتیب جهت‌های همان چیت را با D-pad وارد کنید.",
            ],
          }),
        ]}
        containerClassName="mx-auto max-w-6xl px-4 pt-24 sm:px-6"
        className="mx-auto max-w-6xl px-4 pb-16 sm:px-6"
      >
        <section className="relative mb-10 overflow-hidden rounded-[28px] border border-white/10">
          <div className="relative min-h-56">
            <Image
              src={GTA6_IMAGES.related}
              alt="نمای شبانه Vice City برای راهنمای چیت GTA 6"
              fill
              preload
              fetchPriority="high"
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-[#07060b]/70" />
            <div className="relative p-6 sm:p-10">
              <p className="text-sm font-bold text-fuchsia-300">PS5 و Xbox Series X|S</p>
              <h1 className="mt-3 text-3xl font-black sm:text-5xl">
                چیت‌ها و رمزهای GTA 6
              </h1>
              <p className="mt-4 max-w-3xl leading-8 text-zinc-200">
                فهرست {cheatCount} چیت گزارش‌شده برای Grand Theft Auto VI. کدها
                روی PS5 و Xbox یکسان هستند و فقط بعد از تمام کردن داستان و باز
                شدن چالش هر چیت کار می‌کنند.
              </p>
            </div>
          </div>
        </section>

        <section className="mb-10 grid gap-4 md:grid-cols-3">
          <article className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <h2 className="text-lg font-black">۱. داستان را تمام کنید</h2>
            <p className="mt-2 text-sm leading-7 text-zinc-400">
              قبل از تیتراژ پایانی هیچ چیتی فعال نمی‌شود، حتی اگر کد را بدانید.
            </p>
          </article>
          <article className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <h2 className="text-lg font-black">۲. چالش را باز کنید</h2>
            <p className="mt-2 text-sm leading-7 text-zinc-400">
              بعد از داستان، منوی Cheats در بخش Progress ظاهر می‌شود و شرط هر کد
              را نشان می‌دهد.
            </p>
          </article>
          <article className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <h2 className="text-lg font-black">۳. کد را وارد کنید</h2>
            <p className="mt-2 text-sm leading-7 text-zinc-400">
              تلفن را با D-pad بالا باز کنید، L1+R1 یا LB+RB را نگه دارید و
              جهت‌ها را وارد کنید.
            </p>
          </article>
        </section>

        <section className="mb-10 rounded-2xl border border-orange-300/20 bg-orange-400/10 p-5 text-sm leading-7 text-orange-100">
          فعال کردن هر چیت ذخیره بازی و دریافت تروفی یا Achievement را تا پایان
          همان نشست قطع می‌کند. قبل از استفاده یک ذخیره جداگانه بگیرید. Rockstar
          فهرست رسمی چیت منتشر نکرده است؛ کدهای این صفحه از تطبیق راهنماهای
          GameSpot، GamesRadar و IGN آمده‌اند. شماره‌تلفن‌های GTA 5 در GTA 6 کار
          نمی‌کنند.
        </section>

        <nav className="mb-10 flex flex-wrap gap-2" aria-label="دسته‌های چیت">
          {GTA6_CHEAT_GROUPS.map((group) => (
            <a
              key={group.id}
              href={`#${group.id}`}
              className="rounded-full border border-white/10 px-4 py-2 text-sm text-zinc-300 transition hover:border-fuchsia-300/40 hover:text-white"
            >
              {group.title}
            </a>
          ))}
        </nav>

        {GTA6_CHEAT_GROUPS.map((group) => (
          <section key={group.id} id={group.id} className="mb-12 scroll-mt-28">
            <h2 className="mb-5 text-2xl font-black">{group.title}</h2>
            <div className="space-y-4">
              {group.cheats.map((cheat) => (
                <article
                  key={cheat.name}
                  className="rounded-2xl border border-white/10 bg-white/5 p-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-black">{cheat.name}</h3>
                      <p className="mt-1 text-sm leading-7 text-zinc-400">
                        {cheat.effect}
                      </p>
                    </div>
                    <Gta6CopyCode code={cheat.code} />
                  </div>
                  <p className="mt-4 text-sm text-zinc-300">
                    شرط باز شدن: {cheat.unlock}
                  </p>
                  <p className="mt-2 font-bold text-fuchsia-200">
                    {formatGta6CheatCode(cheat.code)}
                  </p>
                  <p className="mt-1 text-xs tracking-wide text-zinc-500">
                    {cheat.code}
                  </p>
                </article>
              ))}
            </div>
          </section>
        ))}

        <section className="mb-12" aria-labelledby="gta6-cheats-faq">
          <h2 id="gta6-cheats-faq" className="mb-5 text-2xl font-black">
            سوالات متداول چیت GTA 6
          </h2>
          <div className="space-y-3">
            {GTA6_CHEAT_FAQS.map((faq) => (
              <details
                key={faq.question}
                className="rounded-2xl border border-white/10 bg-white/5 p-5"
              >
                <summary className="cursor-pointer font-bold">
                  {faq.question}
                </summary>
                <p className="mt-3 leading-8 text-zinc-400">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href={GTA6_INSTALL_PATH}
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-linear-to-l from-fuchsia-500 to-orange-400 px-6 py-3 text-sm font-extrabold text-white"
          >
            نصب GTA 6 روی کنسول
          </Link>
          <Link
            href="/blog/game-cheats-codes-2026/gta-v-cheats"
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/15 px-6 py-3 text-sm font-extrabold text-white"
          >
            چیت‌های GTA 5
          </Link>
        </div>
      </PageShell>
    </main>
  );
}
