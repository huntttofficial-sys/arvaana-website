import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Container from "@/components/Container";
import JsonLd from "@/components/JsonLd";
import { webPageSchema } from "@/lib/schema";
import { Eyebrow } from "@/components/SectionHeading";
import Button from "@/components/Button";
import CTABand from "@/components/CTABand";
import { brands } from "@/lib/brands";
import { downloads } from "@/lib/downloads";
import { site } from "@/lib/site";

const capabilities = [
  {
    title: "Brand Creation",
    detail:
      "Building purpose-led consumer brands, each designed for a distinct market segment.",
  },
  {
    title: "Product Development",
    detail:
      "Better-for-you formulations and thoughtful product design across categories.",
  },
  {
    title: "Packaging",
    detail:
      "Premium, considered packaging built to win trust on the shelf and beyond.",
  },
  {
    title: "Sales",
    detail:
      "Route-to-market ownership across modern and traditional retail channels.",
  },
  {
    title: "Distribution",
    detail:
      "Multi-channel national reach — from kirana and wholesale to quick commerce.",
  },
  {
    title: "Marketing & Expansion",
    detail:
      "Demand creation and market expansion with national and global ambition.",
  },
];

const brandImagery: Record<string, { src: string; alt: string }> = {
  fitbasics: {
    src: "/images/breads/bread-hero.jpg",
    alt: "The FitBasics healthy bread family in a bright kitchen",
  },
  "ym-foods": {
    src: "/images/lifestyle/ym-foods.jpg",
    alt: "The YM Foods everyday range — cookies, cakes, chocolates and snacks",
  },
  planbee: {
    src: "/images/lifestyle/plan-bee.jpg",
    alt: "PlanBee premium natural honey jars in golden light",
  },
};

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <JsonLd
        data={webPageSchema({
          path: "/",
          title: `${site.name} — ${site.tagline}`,
          description: site.description,
        })}
      />
      {/* 01 — Massive hero, full-bleed with overlay */}
      <section
        className="relative flex min-h-[86svh] items-end overflow-hidden bg-deep"
        data-hero
        data-parallax="12"
      >
        <div className="absolute inset-0" data-hero-media>
          <Image
            src="/images/breads/bread-hero.jpg"
            alt="The FitBasics healthy bread family"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-deep via-deep/60 to-deep/15"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-r from-deep/70 via-deep/20 to-transparent"
        />
        <Container className="relative pb-16 pt-40 sm:pb-24">
          <div className="max-w-3xl">
            <p
              className="text-[11px] font-medium uppercase tracking-[0.28em] text-bone/80"
              data-hero-item
            >
              {site.legalName}
            </p>
            <h1 className="mt-5 font-serif text-5xl leading-[1.02] text-bone sm:text-7xl lg:text-8xl">
              <span className="block" data-hero-item>
                Building Consumer Brands
              </span>
              <span className="block italic text-sage" data-hero-item>
                for Better Living
              </span>
            </h1>
            <p
              className="mt-7 max-w-xl text-base leading-relaxed text-bone/85 sm:text-lg"
              data-hero-item
            >
              A house of purpose-led consumer brands across health foods,
              everyday FMCG and premium natural products.
            </p>
            <div className="mt-10 flex flex-wrap gap-4" data-hero-item>
              <Button href="/brands" variant="light">
                Explore the House
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* 02 — Who we are, editorial light */}
      <section className="bg-cream">
        <Container className="py-24 sm:py-36">
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-7" data-reveal="up">
              <Eyebrow>Who We Are</Eyebrow>
              <h2 className="mt-6 font-serif text-4xl leading-[1.12] text-forest sm:text-5xl lg:text-6xl">
                One platform.
                <br />
                Three brands.
                <br />
                <span className="italic">A single promise — better.</span>
              </h2>
            </div>
            <div
              className="flex flex-col justify-end space-y-6 text-base leading-relaxed text-stone lg:col-span-4 lg:col-start-9"
              data-reveal="up"
            >
              <p>
                Arvaana Ventures Private Limited is the parent company and
                brand-building platform under which multiple consumer brands
                are being developed across health foods, mass-market FMCG and
                specialised natural products.
              </p>
              <p>
                We own the brands, the products and the route to market — with
                investment concentrated in brand, demand and distribution.
              </p>
              <Link
                href="/about"
                className="link-underline self-start text-[12px] font-medium uppercase tracking-[0.18em] text-forest"
              >
                About Arvaana
              </Link>
            </div>
          </div>

          <div
            className="mt-20 grid grid-cols-1 gap-y-10 border-t border-line pt-12 sm:grid-cols-3 sm:gap-x-10"
            data-stagger
          >
            {[
              ["3", "Consumer brands across distinct market segments"],
              ["5", "FitBasics categories live and in pipeline"],
              ["National", "Multi-channel reach with global ambition"],
            ].map(([stat, label]) => (
              <div key={label}>
                <p className="font-serif text-[clamp(3rem,7vw,4.5rem)] leading-none text-forest">
                  {stat}
                </p>
                <p className="mt-4 max-w-[26ch] text-[11px] font-medium uppercase leading-relaxed tracking-[0.16em] text-stone">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 03 — Lifestyle interlude, full-bleed */}
      <section
        className="relative flex min-h-[55svh] items-end overflow-hidden bg-deep sm:min-h-[70svh]"
        data-parallax="14"
      >
        <Image
          src="/images/lifestyle/plan-bee.jpg"
          alt="PlanBee premium natural honey in warm evening light"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-deep/80 via-transparent to-transparent"
        />
        <Container className="relative pb-14">
          <p
            className="max-w-md font-serif text-2xl italic leading-snug text-bone sm:text-3xl"
            data-reveal="up"
          >
            From the first loaf to the last drop — products built for trust.
          </p>
        </Container>
      </section>

      {/* 04 — House of Brands, editorial rows */}
      <section className="bg-cream">
        <Container className="py-24 sm:py-36">
          <div
            className="flex flex-wrap items-end justify-between gap-6"
            data-reveal="up"
          >
            <div>
              <Eyebrow>House of Brands</Eyebrow>
              <h2 className="mt-5 font-serif text-4xl leading-tight text-forest sm:text-6xl">
                The Ecosystem
              </h2>
            </div>
            <Link
              href="/brands"
              className="link-underline text-[12px] font-medium uppercase tracking-[0.18em] text-forest"
            >
              View All Brands
            </Link>
          </div>

          <div className="mt-16 space-y-20 sm:space-y-28">
            {brands.map((brand, i) => {
              const img = brandImagery[brand.slug];
              const reversed = i % 2 === 1;
              return (
                <Link
                  key={brand.slug}
                  href={`/brands/${brand.slug}`}
                  className="group grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
                  data-reveal={reversed ? "right" : "left"}
                >
                  <div
                    className={`relative overflow-hidden lg:col-span-7 ${
                      reversed ? "lg:order-last lg:col-start-6" : ""
                    } ${i === 0 ? "aspect-[16/10]" : "aspect-[16/11]"}`}
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(min-width: 1024px) 58vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <div
                    className={`lg:col-span-4 ${
                      reversed ? "lg:col-start-1" : "lg:col-start-9"
                    }`}
                  >
                    <p className="font-serif text-xl italic text-forest/40">
                      {String(i + 1).padStart(2, "0")}
                    </p>
                    <p className="mt-4 text-[11px] font-medium uppercase tracking-[0.24em] text-forest/60">
                      {brand.segment}
                    </p>
                    <h3 className="mt-3 font-serif text-4xl text-forest sm:text-5xl">
                      {brand.name}
                    </h3>
                    <p className="mt-5 text-base leading-relaxed text-stone">
                      {brand.summary}
                    </p>
                    <span className="link-underline mt-7 inline-block text-[12px] font-medium uppercase tracking-[0.18em] text-forest">
                      Explore {brand.name}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 05 — FitBasics feature, dark impact */}
      <section className="relative overflow-hidden bg-deep">
        <Container className="py-24 sm:py-36">
          <div className="grid items-center gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5" data-reveal="left">
              <Eyebrow tone="light">FitBasics · Health &amp; Nutrition</Eyebrow>
              <h2 className="mt-6 font-serif text-4xl leading-[1.05] text-bone sm:text-6xl">
                Powering
                <br />
                Active
                <br />
                <span className="italic text-sage">Lifestyles</span>
              </h2>
              <p className="mt-7 max-w-md text-base leading-relaxed text-bone/70">
                Meaningful nutrition that stays convenient, accessible and
                genuinely enjoyable — no maida, higher protein, better
                ingredients.
              </p>
              <ul className="mt-10 border-t border-bone/15" data-stagger>
                {[
                  "Healthy Breads",
                  "Instant Coffee",
                  "Kombucha",
                  "Protein Cookies",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-baseline justify-between border-b border-bone/15 py-4"
                  >
                    <span className="font-serif text-2xl text-bone">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-10">
                <Button href="/brands/fitbasics" variant="light">
                  Explore FitBasics
                </Button>
              </div>
            </div>
            <div className="lg:col-span-7" data-reveal="right">
              <div
                className="relative aspect-[4/5] overflow-hidden sm:aspect-[5/5]"
                data-parallax="10"
              >
                <Image
                  src="/images/kombucha/flyer.jpg"
                  alt="FitBasics Kombucha — naturally fermented, seven flavours"
                  fill
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 06 — Coffee feature, colour world */}
      <section className="bg-[#5a3a2f]">
        <div className="mx-auto grid max-w-[1600px] items-center lg:grid-cols-2">
          <div
            className="relative aspect-square overflow-hidden lg:aspect-auto lg:h-full lg:min-h-[640px]"
            data-reveal="fade"
          >
            <Image
              src="/images/coffee/render-smooth.jpg"
              alt="FitBasics Smooth Talker instant coffee sachet"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="px-5 py-20 sm:px-14 sm:py-28 lg:px-20" data-reveal="up">
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#d9b28c]">
              The Instant Coffee Collection
            </p>
            <h2 className="mt-6 font-serif text-4xl leading-[1.08] text-[#f4e9dc] sm:text-5xl">
              Five characters.
              <br />
              <span className="italic">One honest cup.</span>
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-[#f4e9dc]/75">
              Plain Jane, Dark Horse, Nutty Professor, Smooth Talker and
              Caramel Latte — premium instant coffee, ready in moments, in
              modern single-serve sachets.
            </p>
            <div className="mt-10">
              <Button href="/products" variant="light">
                Discover the Range
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 07 — Capabilities, editorial list */}
      <section className="bg-cream">
        <Container className="py-24 sm:py-36">
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-4" data-reveal="left">
              <Eyebrow>What Arvaana Owns &amp; Operates</Eyebrow>
              <h2 className="mt-5 font-serif text-4xl leading-tight text-forest sm:text-5xl">
                In-house
                <br />
                Capabilities
              </h2>
              <p className="mt-6 max-w-sm text-base leading-relaxed text-stone">
                We own the brands, the products and the route to market —
                capital-efficient by design.
              </p>
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <ul data-stagger>
                {capabilities.map((cap, i) => (
                  <li
                    key={cap.title}
                    className="group grid gap-2 border-t border-line py-7 transition-colors duration-500 last:border-b sm:grid-cols-12 sm:gap-6"
                  >
                    <span className="font-serif text-lg italic text-forest/40 sm:col-span-2">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-serif text-2xl text-forest sm:col-span-4">
                      {cap.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-stone sm:col-span-6">
                      {cap.detail}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* 08 — Downloads preview, minimal index */}
      <section className="border-t border-line bg-ivory">
        <Container className="py-24 sm:py-32">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4" data-reveal="left">
              <Eyebrow>Resources</Eyebrow>
              <h2 className="mt-5 font-serif text-4xl text-forest sm:text-5xl">
                Downloads
              </h2>
              <p className="mt-5 max-w-sm text-base leading-relaxed text-stone">
                Corporate and brand materials for investors, distributors and
                partners.
              </p>
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <ul data-stagger>
                {downloads.slice(0, 3).map((item) => (
                  <li key={item.title} className="border-t border-line last:border-b">
                    <a
                      href={item.file}
                      download
                      className="group flex items-baseline justify-between gap-6 py-6"
                    >
                      <div>
                        <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-forest/50">
                          {item.brand} · {item.format}
                        </p>
                        <h3 className="link-underline mt-1.5 inline-block font-serif text-2xl text-forest">
                          {item.title}
                        </h3>
                      </div>
                      <span
                        aria-hidden
                        className="text-forest transition-transform duration-500 group-hover:translate-y-1"
                      >
                        ↓
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
              <Link
                href="/downloads"
                className="link-underline mt-8 inline-block text-[12px] font-medium uppercase tracking-[0.18em] text-forest"
              >
                View All Resources
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <CTABand />
    </>
  );
}
