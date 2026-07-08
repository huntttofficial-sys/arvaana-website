import type { Metadata } from "next";
import Container from "@/components/Container";
import JsonLd from "@/components/JsonLd";
import { webPageSchema, breadcrumbSchema } from "@/lib/schema";
import PageHero from "@/components/PageHero";
import SectionHeading, { Eyebrow } from "@/components/SectionHeading";
import CTABand from "@/components/CTABand";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Arvaana Ventures Private Limited is the parent company and brand-building platform behind FitBasics, YM Foods and PlanBee.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About — Arvaana Ventures",
    description:
      "The parent company and brand-building platform behind FitBasics, YM Foods and PlanBee.",
    url: "/about",
  },
};

const visionPoints = [
  "Diversified house of brands",
  "Better everyday products",
  "Sustainable long-term growth",
];

const missionPoints = [
  "Innovation in better-for-you products",
  "Category-leading brand building",
  "National & global market expansion",
];

const modelSteps = [
  {
    title: "Arvaana Ventures",
    detail: "Brand IP · Product · Go-to-market",
  },
  {
    title: "Brand Development",
    detail: "Purpose-led brands built for distinct segments",
  },
  {
    title: "Distribution & Retail",
    detail: "National multi-channel reach",
  },
  {
    title: "Consumers",
    detail: "Better products for everyday living",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={webPageSchema({
          path: "/about",
          title: "About — Arvaana Ventures",
          description:
            "The parent company and brand-building platform behind FitBasics, YM Foods and PlanBee.",
          type: "AboutPage",
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
      <PageHero
        eyebrow="About Arvaana Ventures"
        title="Who We Are"
        lede="Arvaana Ventures Private Limited is the parent company and brand-building platform under which multiple consumer brands are being developed across health foods, mass-market FMCG and specialised natural products."
      />

      {/* Who we are */}
      <section className="bg-cream">
        <Container className="grid gap-10 py-20 sm:py-28 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="The Platform"
              title="A scalable house of brands focused on better living"
            />
          </div>
          <div className="space-y-6 text-base leading-relaxed text-stone lg:col-span-6 lg:col-start-7">
            <p>
              Our larger vision is to build a scalable house of brands focused
              on better living, strong distribution and long-term national and
              global growth. Arvaana owns the brands, the products and the
              route to market — brand creation, product development, packaging,
              sales, distribution, and marketing &amp; expansion.
            </p>
            <p>
              The model is capital-efficient by design, with investment
              concentrated in brand, demand and distribution.
            </p>
          </div>
        </Container>
      </section>

      {/* Vision & Mission */}
      <section className="border-y border-line bg-ivory">
        <Container className="py-20 sm:py-28">
          <SectionHeading
            eyebrow="Our Direction"
            title="Vision & Mission"
            align="center"
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2" data-stagger>
            <div className="border border-line bg-cream p-9">
              <Eyebrow>Vision</Eyebrow>
              <p className="mt-4 font-serif text-2xl leading-snug text-forest">
                To build a diversified portfolio of consumer brands that
                improve everyday living through better products, stronger
                distribution and sustainable long-term growth.
              </p>
              <ul className="mt-7 space-y-3">
                {visionPoints.map((point) => (
                  <li
                    key={point}
                    className="border-l-2 border-sage pl-4 text-sm text-stone"
                  >
                    {point}
                  </li>
                ))}
              </ul>
            </div>
            <div className="border border-line bg-cream p-9">
              <Eyebrow>Mission</Eyebrow>
              <p className="mt-4 font-serif text-2xl leading-snug text-forest">
                To develop and scale category-leading brands across health
                foods, FMCG and premium natural products through innovation and
                market expansion.
              </p>
              <ul className="mt-7 space-y-3">
                {missionPoints.map((point) => (
                  <li
                    key={point}
                    className="border-l-2 border-sage pl-4 text-sm text-stone"
                  >
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* Business model */}
      <section className="bg-cream">
        <Container className="py-20 sm:py-28">
          <SectionHeading
            eyebrow="Business Model"
            title="From brand to consumer"
            align="center"
            lede="A focused value chain — Arvaana concentrates on brand, demand and distribution."
          />
          <div className="mx-auto mt-12 grid max-w-4xl gap-4 sm:grid-cols-4" data-stagger>
            {modelSteps.map((step, i) => (
              <div key={step.title} className="relative">
                <div className="h-full border border-line bg-ivory p-6 text-center transition-colors duration-300 hover:bg-bone/60">
                  <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-forest/50">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-3 font-serif text-lg leading-snug text-forest">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-stone">
                    {step.detail}
                  </p>
                </div>
                {i < modelSteps.length - 1 && (
                  <span
                    aria-hidden
                    className="absolute -right-3.5 top-1/2 hidden -translate-y-1/2 text-forest/40 sm:block"
                  >
                    →
                  </span>
                )}
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Founder's message */}
      <section className="bg-forest">
        <Container className="py-20 sm:py-28">
          <div className="mx-auto max-w-3xl" data-reveal="up">
            <Eyebrow tone="light">Founder&apos;s Message</Eyebrow>
            <h2 className="mt-4 font-serif text-3xl leading-tight text-bone sm:text-4xl">
              A Vision for Sustainable Brand Building
            </h2>
            <div className="mt-8 space-y-6 text-base leading-relaxed text-bone/80">
              <p>
                “At Arvaana, we set out to build more than products — we are
                building a diversified house of brands designed to improve
                everyday living. Our model lets us focus on what matters most:
                creating brands consumers trust, developing better products,
                and reaching people through strong, scalable distribution.
              </p>
              <p>
                From FitBasics in health and nutrition, to YM Foods at
                mass-market scale, to PlanBee in premium natural products —
                each brand is a deliberate step toward a balanced, resilient
                and growing FMCG group with national and global ambition. We
                invite investors, distributors, retailers and strategic
                partners to build that future with us.”
              </p>
            </div>
            <div className="mt-10 border-t border-bone/15 pt-7">
              <p className="font-serif text-xl text-bone">
                {site.founder.name}
              </p>
              <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.22em] text-sage">
                {site.founder.role} · {site.name}
              </p>
            </div>
          </div>
        </Container>
      </section>

      <CTABand />
    </>
  );
}
