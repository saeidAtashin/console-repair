import Gta6Consoles from "@/app/components/gta-6/Gta6Consoles";
import Gta6Faq from "@/app/components/gta-6/Gta6Faq";
import Gta6FinalCta from "@/app/components/gta-6/Gta6FinalCta";
import Gta6Hero from "@/app/components/gta-6/Gta6Hero";
import Gta6MobileCallBar from "@/app/components/gta-6/Gta6MobileCallBar";
import Gta6Offer from "@/app/components/gta-6/Gta6Offer";
import Gta6Process from "@/app/components/gta-6/Gta6Process";
import Gta6Related from "@/app/components/gta-6/Gta6Related";
import Gta6Why from "@/app/components/gta-6/Gta6Why";
import PageShell from "@/app/components/seo/PageShell";
import {
  GTA6_FAQS,
  GTA6_IMAGES,
  GTA6_INSTALL_DESCRIPTION,
  GTA6_INSTALL_PATH,
  GTA6_INSTALL_TITLE,
} from "@/lib/gta-6-installation";
import { faqPageJsonLd, webPageJsonLd } from "@/lib/seo/jsonld";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: GTA6_INSTALL_TITLE,
  description: GTA6_INSTALL_DESCRIPTION,
  path: GTA6_INSTALL_PATH,
  ogImage: GTA6_IMAGES.og,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  keywords: [
    "نصب GTA 6",
    "نصب GTA 6 روی PS5",
    "نصب GTA 6 روی Xbox",
    "راه‌اندازی GTA VI",
  ],
});

export default function Gta6InstallationPage() {
  return (
    <main className="min-h-screen bg-[#07060b] text-white">
      <PageShell
        currentPath={GTA6_INSTALL_PATH}
        breadcrumbs={[
          { label: "خانه", href: "/" },
          { label: "نصب بازی", href: "/services/game-install" },
          { label: "نصب GTA 6" },
        ]}
        jsonLd={[
          webPageJsonLd({
            name: GTA6_INSTALL_TITLE,
            description: GTA6_INSTALL_DESCRIPTION,
            path: GTA6_INSTALL_PATH,
          }),
          faqPageJsonLd([...GTA6_FAQS]),
        ]}
        containerClassName="mx-auto max-w-6xl px-4 pt-24 sm:px-6"
        breadcrumbClassName="mb-4"
        className=""
      >
        <Gta6Hero />
        <Gta6Offer />
        <Gta6Consoles />
        <Gta6Why />
        <Gta6Process />
        <Gta6Faq />
        <Gta6FinalCta />
        <Gta6Related />
      </PageShell>
      <Gta6MobileCallBar />
    </main>
  );
}
