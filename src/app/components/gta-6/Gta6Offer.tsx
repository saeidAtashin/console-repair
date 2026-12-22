import Image from "next/image";

import { GTA6_IMAGES } from "@/lib/gta-6-installation";

import Gta6CallLink from "./Gta6CallLink";
import Gta6Motion from "./Gta6Motion";

export default function Gta6Offer() {
  return (
    <section
      id="install-terms"
      className="relative overflow-hidden border-y border-white/10 bg-[#0b0712] py-20"
    >
      <div className="pointer-events-none absolute -left-24 top-0 h-64 w-64 rounded-full bg-fuchsia-600/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-0 h-64 w-64 rounded-full bg-orange-500/15 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
        <Gta6Motion>
          <p className="text-sm font-bold text-orange-300">فرصت محدود هماهنگی</p>
          <h2 className="mt-3 text-3xl font-black text-white sm:text-4xl">
            فرصت ویژه برای طرفداران GTA 6
          </h2>
          <p className="mt-4 text-base leading-8 text-zinc-300">
            برای نصب GTA 6 روی کنسول خود، همین حالا با فیکس بازی تماس بگیر و از
            شرایط ویژه نصب مطلع شو.
          </p>
          <div className="mt-8">
            <Gta6CallLink className="min-h-14">استعلام قیمت و تخفیف</Gta6CallLink>
          </div>
        </Gta6Motion>

        <Gta6Motion delay={0.08}>
          <div className="relative aspect-16/10 overflow-hidden rounded-[28px] border border-white/10">
            <Image
              src={GTA6_IMAGES.offer}
              alt="تصویر رسمی Jason و Lucia در فضای Vice City"
              fill
              loading="lazy"
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/50 to-transparent" />
          </div>
        </Gta6Motion>
      </div>
    </section>
  );
}
