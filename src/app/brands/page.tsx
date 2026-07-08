import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Container from "@/components/Container";
import { Eyebrow } from "@/components/SectionHeading";
import Button from "@/components/Button";
import CTABand from "@/components/CTABand";
import JsonLd from "@/components/JsonLd";
import { webPageSchema, breadcrumbSchema } from "@/lib/schema";
import { brands } from "@/lib/brands";

export const metadata: Metadata = {
  title: "Our Brands",
  description:
    "A curated portfolio of high-growth consumer brands — FitBasics, YM Foods and PlanBee — built on wellness, authenticity and uncompromising quality.",
  alternates: { canonical: "/brands" },
  openGraph: {
    title: "Our Brands — Arvaana Ventures",
    description:
      "FitBasics, YM Foods and PlanBee — a balanced FMCG ecosystem across health, mass-market and premium segments.",
    url: "/brands",
  },
};

const comparisonRows = [
  { key: "segment", label: "Segment" },
  { key: "focus", label: "Focus" },
  { key: "channels", label: "Channels" },
  { key: "positioning", label: "Positioning" },
] as const;

const fitbasics = brands[0];
const ymFoods = brands[1];
const planBee = brands[2];

export default function BrandsPage() {
  return (
    <>
      <JsonLd
        data={webPageSchema({
          path: "/brands",
          title: "Our Brands — Arvaana Ventures",
          description:
            "FitBasics, YM Foods and PlanBee — a balanced FMCG ecosystem across health, mass-market and premium segments.",
          type: "CollectionPage",
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Brands", path: "/brands" },
        ])}
      />
      {/* Editorial opening */}
      <section className="border-b border-line bg-ivory">
        <Container className="py-20 sm:py-32">
          <div className="max-w-4xl" data-hero>
            <div data-hero-item>
              <Eyebrow>House of Brands</Eyebrow>
            </div>
            <h1
              className="mt-6 font-serif text-5xl leading-[1.02] text-forest sm:text-8xl"
              data-hero-item
            >
              Our <span className="italic">Brands</span>
            </h1>
            <p
              className="mt-8 max-w-2xl text-base leading-relaxed text-stone sm:text-lg"
              data-hero-item
            >
              We don&apos;t just invest; we create purpose-led brands built on
              the principles of wellness, authenticity and uncompromising
              quality — each serving a distinct segment, together forming a
              balanced FMCG ecosystem.
            </p>
          </div>
        </Container>
      </section>

      {/* FitBasics — the flagship treatment */}
      <section
        className="relative flex min-h-[70svh] items-end overflow-hidden bg-deep"
        data-parallax="14"
      >
        <Image
          src="/images/breads/bread-hero.jpg"
          alt="The FitBasics healthy bread family"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-deep via-deep/35 to-transparent"
        />
        <Container className="relative pb-16 pt-48 sm:pb-20">
          <div data-stagger>
            <p className="font-serif text-xl italic text-bone/60">01</p>
            <p className="mt-3 text-[11px] font-medium uppercase tracking-[0.28em] text-sage">
              {fitbasics.segment}
            </p>
            <h2 className="mt-4 font-serif text-5xl text-bone sm:text-7xl">
              FitBasics
            </h2>
          </div>
        </Container>
      </section>

      <section className="bg-cream">
        <Container className="py-20 sm:py-28">
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5" data-reveal="left">
              <h3 className="font-serif text-4xl leading-[1.1] text-forest sm:text-5xl">
                Nutrition made
                <br />
                <span className="italic">practical</span>
              </h3>
            </div>
            <div
              className="space-y-6 text-base leading-relaxed text-stone lg:col-span-6 lg:col-start-7"
              data-reveal="right"
            >
              <p>{fitbasics.description}</p>
              <ul className="grid grid-cols-2 gap-x-8 border-t border-line pt-6">
                {fitbasics.highlights.map((h) => (
                  <li
                    key={h}
                    className="border-b border-line py-3 text-sm text-ink"
                  >
                    {h}
                  </li>
                ))}
              </ul>
              <Button href="/brands/fitbasics">Explore FitBasics</Button>
            </div>
          </div>
        </Container>

        {/* FitBasics product story strip */}
        <div
          className="mx-auto grid max-w-[1600px] gap-1 px-1 sm:grid-cols-3"
          data-stagger
        >
          {[
            {
              src: "/images/breads/high-protein.jpg",
              alt: "FitBasics High-Protein Bread — 54g protein, no maida",
              label: "Healthy Breads",
            },
            {
              src: "/images/coffee/render-nutty.jpg",
              alt: "FitBasics Nutty Professor instant coffee sachet",
              label: "Instant Coffee",
            },
            {
              src: "/images/kombucha/rose-hibiscus.jpg",
              alt: "FitBasics Rose Hibiscus kombucha",
              label: "Kombucha",
            },
          ].map((img) => (
            <Link
              key={img.label}
              href="/products"
              className="group relative block aspect-[4/5] overflow-hidden bg-bone sm:aspect-[3/4]"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(min-width: 640px) 33vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-deep/60 via-transparent to-transparent"
              />
              <p className="absolute bottom-6 left-6 font-serif text-2xl text-bone">
                {img.label}
              </p>
            </Link>
          ))}
        </div>
        <div className="h-20 sm:h-28" />
      </section>

      {/* YM Foods — text left, image right */}
      <section className="border-t border-line bg-ivory">
        <Container className="py-20 sm:py-32">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4" data-reveal="left">
              <p className="font-serif text-xl italic text-forest/40">02</p>
              <p className="mt-3 text-[11px] font-medium uppercase tracking-[0.26em] text-forest/60">
                {ymFoods.segment}
              </p>
              <h2 className="mt-4 font-serif text-5xl text-forest sm:text-6xl">
                YM Foods
              </h2>
              <p className="mt-6 text-base leading-relaxed text-stone">
                {ymFoods.description}
              </p>
              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
                {ymFoods.highlights.map((h) => (
                  <li
                    key={h}
                    className="font-serif text-xl italic text-forest/80"
                  >
                    {h}
                  </li>
                ))}
              </ul>
              <div className="mt-10">
                <Button href="/brands/ym-foods" variant="outline">
                  Explore YM Foods
                </Button>
              </div>
            </div>
            <Link
              href="/brands/ym-foods"
              className="group relative block aspect-[16/11] overflow-hidden lg:col-span-7 lg:col-start-6"
              data-reveal="right"
            >
              <Image
                src="/images/lifestyle/ym-foods.jpg"
                alt="The YM Foods everyday range — cookies, cakes, chocolates and snacks"
                fill
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
            </Link>
          </div>
        </Container>
      </section>

      {/* PlanBee — image left, text right */}
      <section className="border-t border-line bg-cream">
        <Container className="py-20 sm:py-32">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <Link
              href="/brands/planbee"
              className="group relative block aspect-[16/11] overflow-hidden lg:col-span-7"
              data-reveal="left"
            >
              <Image
                src="/images/lifestyle/plan-bee.jpg"
                alt="PlanBee premium natural honey jars in golden light"
                fill
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
            </Link>
            <div className="lg:col-span-4 lg:col-start-9" data-reveal="right">
              <p className="font-serif text-xl italic text-forest/40">03</p>
              <p className="mt-3 text-[11px] font-medium uppercase tracking-[0.26em] text-forest/60">
                {planBee.segment}
              </p>
              <h2 className="mt-4 font-serif text-5xl text-forest sm:text-6xl">
                PlanBee
              </h2>
              <p className="mt-6 text-base leading-relaxed text-stone">
                {planBee.description}
              </p>
              <ul className="mt-8 border-t border-line">
                {planBee.highlights.slice(0, 5).map((h) => (
                  <li
                    key={h}
                    className="border-b border-line py-3 text-sm text-ink"
                  >
                    {h}
                  </li>
                ))}
              </ul>
              <div className="mt-10">
                <Button href="/brands/planbee" variant="outline">
                  Explore PlanBee
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Portfolio comparison — dark editorial */}
      <section className="bg-deep">
        <Container className="py-24 sm:py-36">
          <div data-reveal="up">
            <Eyebrow tone="light">At a Glance</Eyebrow>
            <h2 className="mt-5 font-serif text-4xl text-bone sm:text-6xl">
              Portfolio Comparison
            </h2>
          </div>
          <div className="mt-14 overflow-x-auto" data-reveal="fade">
            <table className="w-full min-w-[720px] border-collapse text-left">
              <thead>
                <tr className="border-b border-bone/25">
                  <th className="py-5 pr-6 text-[11px] font-medium uppercase tracking-[0.22em] text-bone/50">
                    Brand
                  </th>
                  {brands.map((brand) => (
                    <th
                      key={brand.slug}
                      className="py-5 pr-6 font-serif text-3xl font-normal text-bone"
                    >
                      {brand.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row) => (
                  <tr key={row.key} className="border-b border-bone/10">
                    <td className="py-6 pr-6 align-top text-[11px] font-medium uppercase tracking-[0.22em] text-bone/50">
                      {row.label}
                    </td>
                    {brands.map((brand) => (
                      <td
                        key={brand.slug}
                        className="py-6 pr-6 align-top text-sm leading-relaxed text-bone/85"
                      >
                        {brand.comparison[row.key]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      {/* Investment case — editorial columns */}
      <section className="bg-cream">
        <Container className="py-24 sm:py-36">
          <div className="max-w-2xl" data-reveal="up">
            <Eyebrow>The Investment Case</Eyebrow>
            <h2 className="mt-5 font-serif text-4xl leading-tight text-forest sm:text-6xl">
              Why Arvaana <span className="italic">Ventures</span>
            </h2>
          </div>
          <div className="mt-16 grid gap-x-12 gap-y-14 md:grid-cols-3" data-stagger>
            {brands.map((brand, i) => (
              <div key={brand.slug} className="border-t border-forest/25 pt-8">
                <p className="font-serif text-lg italic text-forest/40">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-2 font-serif text-3xl text-forest">
                  {brand.name}
                </h3>
                <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.22em] text-forest/50">
                  {brand.comparison.segment}
                </p>
                <ul className="mt-6 space-y-3">
                  {brand.highlights.slice(0, 4).map((h) => (
                    <li key={h} className="text-sm leading-relaxed text-stone">
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p
            className="mt-16 max-w-3xl font-serif text-2xl italic leading-snug text-forest sm:text-3xl"
            data-reveal="up"
          >
            Together, these brands create a balanced FMCG ecosystem serving
            health-conscious, mass-market and premium segments.
          </p>
        </Container>
      </section>

      <CTABand />
    </>
  );
}
