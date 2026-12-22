import Image from "next/image";

import { GTA6_CONSOLES } from "@/lib/gta-6-installation";

import Gta6CallLink from "./Gta6CallLink";
import Gta6Motion from "./Gta6Motion";

export default function Gta6Consoles() {
  return (
    <section className="bg-[#07060b] py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Gta6Motion>
          <h2 className="text-3xl font-black text-white sm:text-4xl">
            GTA 6 روی کنسول شما
          </h2>
          <p className="mt-3 max-w-2xl text-zinc-400">
            عرضه رسمی بازی روی PlayStation 5 و Xbox Series X|S انجام شده است.
            شرایط نصب هر دستگاه پس از تماس بررسی می‌شود.
          </p>
        </Gta6Motion>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {GTA6_CONSOLES.map((consoleItem, index) => (
            <Gta6Motion key={consoleItem.id} delay={index * 0.06}>
              <article className="flex h-full flex-col overflow-hidden rounded-[28px] border border-white/10 bg-white/5 backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-fuchsia-300/30">
                <div className="relative aspect-square bg-black/40">
                  <Image
                    src={consoleItem.image}
                    alt={consoleItem.imageAlt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-contain p-6"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-black text-white">
                    {consoleItem.name}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-7 text-zinc-400">
                    {consoleItem.description}
                  </p>
                  <div className="mt-6">
                    <Gta6CallLink variant="ghost" className="min-h-14 w-full">
                      تماس برای استعلام شرایط
                    </Gta6CallLink>
                  </div>
                </div>
              </article>
            </Gta6Motion>
          ))}
        </div>
      </div>
    </section>
  );
}
