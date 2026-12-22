import { GTA6_STEPS } from "@/lib/gta-6-installation";

import Gta6Motion from "./Gta6Motion";

export default function Gta6Process() {
  return (
    <section className="bg-[#07060b] py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Gta6Motion>
          <h2 className="text-3xl font-black text-white sm:text-4xl">
            چطور GTA 6 رو نصب کنیم؟
          </h2>
        </Gta6Motion>

        <ol className="relative mt-12 grid gap-6 md:grid-cols-4">
          <div className="pointer-events-none absolute top-7 right-8 left-8 hidden h-px bg-linear-to-l from-orange-400/0 via-fuchsia-400/50 to-orange-400/0 md:block" />
          {GTA6_STEPS.map((step, index) => (
            <Gta6Motion key={step.title} delay={index * 0.06}>
              <li className="relative rounded-[24px] border border-white/10 bg-white/5 p-6 backdrop-blur-md">
                <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-linear-to-br from-fuchsia-500 to-orange-400 text-sm font-black text-white">
                  {index + 1}
                </span>
                <h3 className="text-lg font-black text-white">{step.title}</h3>
                <p className="mt-2 text-sm leading-7 text-zinc-400">
                  {step.description}
                </p>
              </li>
            </Gta6Motion>
          ))}
        </ol>
      </div>
    </section>
  );
}
