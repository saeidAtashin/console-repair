import Image from "next/image";

import { GTA6_IMAGES } from "@/lib/gta-6-installation";

import Gta6CallLink from "./Gta6CallLink";

export default function Gta6FinalCta() {
  return (
    <section className="relative isolate overflow-hidden py-28">
      <Image
        src={GTA6_IMAGES.finalCta}
        alt="تابلوی Vice City در تصویری سینمایی از GTA 6"
        fill
        loading="lazy"
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-[#07060b]/75" />
      <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
        <h2 className="text-4xl font-black text-white sm:text-5xl">
          Vice City منتظرته!
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-zinc-200">
          برای اطلاع از هزینه و دریافت تخفیف ویژه نصب GTA 6 روی PS5 و Xbox همین
          حالا با فیکس بازی تماس بگیر.
        </p>
        <div className="mt-8 flex justify-center">
          <Gta6CallLink className="min-h-14 px-8 text-base">
            تماس با فیکس بازی
          </Gta6CallLink>
        </div>
      </div>
    </section>
  );
}
