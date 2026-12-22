import {
  ClipboardCheck,
  Headset,
  MessageCircle,
  Wallet,
} from "lucide-react";

import { GTA6_BENEFITS } from "@/lib/gta-6-installation";

import Gta6Motion from "./Gta6Motion";

const ICONS = [MessageCircle, ClipboardCheck, Wallet, Headset] as const;

export default function Gta6Why() {
  return (
    <section className="border-y border-white/10 bg-[#0b0712] py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Gta6Motion>
          <h2 className="text-3xl font-black text-white sm:text-4xl">
            چرا فیکس بازی؟
          </h2>
        </Gta6Motion>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {GTA6_BENEFITS.map((benefit, index) => {
            const Icon = ICONS[index] ?? MessageCircle;
            return (
              <Gta6Motion key={benefit.title} delay={index * 0.05}>
                <article className="h-full rounded-[24px] border border-white/10 bg-white/5 p-6 backdrop-blur-md transition hover:border-orange-300/30">
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-linear-to-br from-fuchsia-500/20 to-orange-400/20 text-fuchsia-200">
                    <Icon className="h-5 w-5" aria-hidden />
                  </div>
                  <h3 className="text-lg font-black text-white">{benefit.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-zinc-400">
                    {benefit.description}
                  </p>
                </article>
              </Gta6Motion>
            );
          })}
        </div>
      </div>
    </section>
  );
}
