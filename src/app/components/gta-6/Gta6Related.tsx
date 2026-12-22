import Image from "next/image";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

import { GTA6_CHEATS_PATH, GTA6_IMAGES } from "@/lib/gta-6-installation";

export default function Gta6Related() {
  return (
    <section className="bg-[#07060b] py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Link
          href={GTA6_CHEATS_PATH}
          className="group grid overflow-hidden rounded-[28px] border border-white/10 bg-white/5 transition hover:border-fuchsia-300/30 md:grid-cols-[280px_1fr]"
        >
          <div className="relative min-h-48">
            <Image
              src={GTA6_IMAGES.related}
              alt="نمایی از Vice City مرتبط با راهنمای GTA 6"
              fill
              loading="lazy"
              sizes="(max-width: 768px) 100vw, 280px"
              className="object-cover transition duration-500 group-hover:scale-105"
            />
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-8">
            <h2 className="text-2xl font-black text-white">
              دنبال رمزها و چیت‌های GTA 6 هستی؟
            </h2>
            <p className="mt-3 text-zinc-400">
              به راهنمای کامل چیت‌ها و رمزهای GTA 6 سر بزن.
            </p>
            <span className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-fuchsia-300">
              مشاهده صفحه چیت GTA 6
              <ChevronLeft className="h-4 w-4" />
            </span>
          </div>
        </Link>

        <p className="mt-8 text-xs leading-6 text-zinc-500">
          فیکس بازی نماینده رسمی Rockstar Games یا Take-Two Interactive نیست.
          علائم تجاری Grand Theft Auto و تصاویر بازی متعلق به صاحبان آن‌هاست.
          تصویر Xbox Series S از Wikimedia Commons با مجوز CC BY 4.0 استفاده شده
          است.
        </p>
      </div>
    </section>
  );
}
