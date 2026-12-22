import Image from "next/image";
import Link from "next/link";

import { GTA6_IMAGES } from "@/lib/gta-6-installation";

import Gta6CallLink from "./Gta6CallLink";

export default function Gta6Hero() {
  return (
    <section className="relative isolate min-h-[78vh] overflow-hidden">
      <Image
        src={GTA6_IMAGES.hero}
        alt="نمای سینمایی Vice City هنگام غروب برای معرفی نصب GTA 6"
        fill
        preload
        fetchPriority="high"
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-linear-to-l from-[#07060b]/40 via-[#07060b]/72 to-[#07060b]/92" />
      <div className="absolute inset-0 bg-linear-to-t from-[#07060b] via-transparent to-[#07060b]/50" />

      <div className="relative mx-auto flex min-h-[78vh] max-w-6xl flex-col justify-end px-4 pb-16 pt-10 sm:px-6 lg:justify-center lg:pb-24">
        <div className="max-w-2xl">
          <p className="mb-5 inline-flex items-center rounded-full border border-orange-300/30 bg-orange-400/10 px-4 py-1.5 text-sm font-bold text-orange-200">
            🔥 تخفیف ویژه نصب GTA 6
          </p>
          <p className="mb-3 text-sm font-black tracking-[0.35em] text-fuchsia-300">
            GTA VI
          </p>
          <h1 className="text-4xl font-black leading-tight text-white sm:text-5xl lg:text-6xl">
            نصب GTA 6؛ تجربه‌ای فراتر از یک بازی!
          </h1>
          <p className="mt-5 max-w-xl text-base leading-8 text-zinc-200 sm:text-lg">
            برای ورود به دنیای Vice City آماده‌ای؟ با خدمات فیکس بازی، برای نصب و
            راه‌اندازی GTA 6 روی کنسول PS5 و Xbox اقدام کن و از پیشنهاد ویژه ما
            بهره‌مند شو.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Gta6CallLink className="min-h-14">
              تماس برای دریافت تخفیف ویژه
            </Gta6CallLink>
            <Link
              href="#install-terms"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-extrabold text-white transition hover:border-fuchsia-300/50 hover:bg-white/10"
            >
              مشاهده شرایط نصب
            </Link>
          </div>
        </div>

        <div className="mt-10 w-fit rounded-3xl border border-white/15 bg-black/35 px-5 py-4 backdrop-blur-md">
          <p className="text-xs font-bold text-fuchsia-200">پیشنهاد ویژه فیکس بازی</p>
          <p className="mt-1 text-lg font-black text-white">تخفیف نصب GTA 6</p>
          <p className="mt-1 text-sm text-zinc-300">
            جزئیات پیشنهاد فقط هنگام تماس اعلام می‌شود.
          </p>
        </div>
      </div>
    </section>
  );
}
