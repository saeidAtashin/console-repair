import { GTA6_FAQS } from "@/lib/gta-6-installation";

export default function Gta6Faq() {
  return (
    <section
      className="border-y border-white/10 bg-[#0b0712] py-20"
      aria-labelledby="gta6-faq-title"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 id="gta6-faq-title" className="text-3xl font-black text-white sm:text-4xl">
          سوالات متداول نصب GTA 6
        </h2>
        <div className="mt-10 space-y-4">
          {GTA6_FAQS.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-md"
            >
              <summary className="cursor-pointer list-none font-bold text-white marker:content-none">
                <h3 className="inline text-base font-bold">{faq.question}</h3>
              </summary>
              <p className="mt-4 leading-8 text-zinc-400">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
