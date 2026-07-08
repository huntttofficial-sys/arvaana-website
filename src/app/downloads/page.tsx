import type { Metadata } from "next";
import Container from "@/components/Container";
import PageHero from "@/components/PageHero";
import DownloadCard from "@/components/DownloadCard";
import CTABand from "@/components/CTABand";
import JsonLd from "@/components/JsonLd";
import { webPageSchema, breadcrumbSchema } from "@/lib/schema";
import { downloads } from "@/lib/downloads";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Downloads",
  description:
    "Corporate and brand resources from Arvaana Ventures — corporate profile, brand presentations and product materials, available as PDF downloads.",
  alternates: { canonical: "/downloads" },
  openGraph: {
    title: "Downloads — Arvaana Ventures",
    description:
      "Corporate profile, brand presentations and product materials, available as PDF downloads.",
    url: "/downloads",
  },
};

export default function DownloadsPage() {
  return (
    <>
      <JsonLd
        data={webPageSchema({
          path: "/downloads",
          title: "Downloads — Arvaana Ventures",
          description:
            "Corporate profile, brand presentations and product materials, available as PDF downloads.",
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Downloads", path: "/downloads" },
        ])}
      />
      <PageHero
        eyebrow="Resources"
        title="Downloads"
        lede="Corporate and brand materials for investors, distributors, retailers and partners — available as PDF downloads."
      />

      <section className="bg-cream">
        <Container className="py-20 sm:py-28">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3" data-stagger>
            {downloads.map((item) => (
              <DownloadCard key={item.title} item={item} />
            ))}
          </div>
          <p className="mt-12 max-w-xl text-sm leading-relaxed text-stone">
            Looking for something specific? Write to{" "}
            <a
              href={`mailto:${site.email}`}
              className="text-forest underline decoration-forest/30 underline-offset-4 transition-colors duration-300 hover:decoration-forest"
            >
              {site.email}
            </a>{" "}
            and we&apos;ll share the latest materials.
          </p>
        </Container>
      </section>

      <CTABand />
    </>
  );
}
