import type { Metadata } from "next";
import Image from "next/image";
import Container from "@/components/Container";
import ProductCard from "@/components/ProductCard";
import { Eyebrow } from "@/components/SectionHeading";
import Button from "@/components/Button";
import CTABand from "@/components/CTABand";
import JsonLd from "@/components/JsonLd";
import { webPageSchema, breadcrumbSchema, productListSchema } from "@/lib/schema";
import { productGroups } from "@/lib/products";

export const metadata: Metadata = {
  title: "Products",
  description:
    "The Arvaana product portfolio — healthy breads, instant coffee, kombucha, everyday snacks and premium honey across FitBasics, YM Foods and PlanBee.",
  alternates: { canonical: "/products" },
  openGraph: {
    title: "Products — Arvaana Ventures",
    description:
      "Healthy breads, instant coffee, kombucha, everyday snacks and premium honey across FitBasics, YM Foods and PlanBee.",
    url: "/products",
  },
};

const breads = productGroups[0];
const coffee = productGroups[1];
const kombucha = productGroups[2];
const ymFoods = productGroups[4];
const planBee = productGroups[5];

export default function ProductsPage() {
  return (
    <>
      <JsonLd
        data={webPageSchema({
          path: "/products",
          title: "Products — Arvaana Ventures",
          description:
            "Healthy breads, instant coffee, kombucha, everyday snacks and premium honey across FitBasics, YM Foods and PlanBee.",
          type: "CollectionPage",
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
        ])}
      />
      <JsonLd
        data={productListSchema(
          "/products",
          productGroups.flatMap((g) =>
            g.items.map((item) => ({
              name: `${item.brand} ${item.name}`,
              brand: item.brand,
              image: item.image,
            }))
          )
        )}
      />
      {/* Editorial opening */}
      <section className="border-b border-line bg-ivory">
        <Container className="py-20 sm:py-32">
          <div className="max-w-4xl" data-hero>
            <div data-hero-item>
              <Eyebrow>The Portfolio</Eyebrow>
            </div>
            <h1
              className="mt-6 font-serif text-5xl leading-[1.02] text-forest sm:text-8xl"
              data-hero-item
            >
              Our <span className="italic">Products</span>
            </h1>
            <p
              className="mt-8 max-w-2xl text-base leading-relaxed text-stone sm:text-lg"
              data-hero-item
            >
              From healthier everyday staples to functional beverages and
              premium natural products — every product in the house is built on
              the same promise of quality, trust and thoughtful design.
            </p>
          </div>
        </Container>
      </section>

      {/* ————— Story I · Healthy Breads ————— */}
      <section
        className="relative flex min-h-[65svh] items-end overflow-hidden bg-deep"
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
          className="absolute inset-0 bg-gradient-to-t from-deep via-deep/30 to-transparent"
        />
        <Container className="relative pb-14 pt-44">
          <div data-stagger>
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-sage">
              FitBasics · Story I
            </p>
            <h2 className="mt-4 font-serif text-5xl text-bone sm:text-7xl">
              The Healthy Bread Range
            </h2>
          </div>
        </Container>
      </section>

      <section className="bg-cream">
        <Container className="py-20 sm:py-28">
          <div className="grid gap-12 lg:grid-cols-12">
            <p
              className="max-w-xl text-base leading-relaxed text-stone lg:col-span-5 sm:text-lg"
              data-reveal="left"
            >
              {breads.intro} Whole wheat options, no-maida choices,
              high-protein formulations and high-fibre benefits — everyday
              nutrition, without compromise.
            </p>
            {/* Editorial feature — the hero SKU */}
            <div className="lg:col-span-6 lg:col-start-7" data-reveal="right">
              <div className="grid items-center gap-8 sm:grid-cols-2">
                <div className="group relative aspect-[4/5] overflow-hidden bg-bone">
                  <Image
                    src="/images/breads/high-protein.jpg"
                    alt="FitBasics High-Protein Bread"
                    fill
                    sizes="(min-width: 640px) 25vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                </div>
                <div>
                  <p className="font-serif text-7xl leading-none text-forest">
                    54g
                  </p>
                  <p className="mt-3 text-[11px] font-medium uppercase tracking-[0.22em] text-forest/60">
                    Protein · No Maida
                  </p>
                  <p className="mt-5 text-sm leading-relaxed text-stone">
                    The High-Protein Bread leads a range designed to deliver
                    improved nutrition versus conventional bakery products.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div
            className="mt-16 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4"
            data-stagger
          >
            {breads.items.map((item) => (
              <ProductCard key={item.name} item={item} />
            ))}
          </div>
        </Container>
      </section>

      {/* ————— Story II · Instant Coffee ————— */}
      <section className="bg-[#e5b56d]">
        <div className="mx-auto grid max-w-[1600px] items-center lg:grid-cols-2">
          <div
            className="px-5 py-20 sm:px-14 sm:py-28 lg:order-last lg:px-20"
            data-reveal="right"
          >
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#5a3a2f]">
              FitBasics · Story II
            </p>
            <h2 className="mt-6 font-serif text-4xl leading-[1.05] text-[#3d2a1f] sm:text-6xl">
              The Instant Coffee
              <br />
              <span className="italic">Collection</span>
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-[#3d2a1f]/80">
              {coffee.intro}
            </p>
            <p className="mt-4 max-w-md font-serif text-2xl italic leading-snug text-[#3d2a1f]">
              Plain Jane · Dark Horse · Nutty Professor · Smooth Talker ·
              Caramel Latte
            </p>
          </div>
          <div
            className="relative aspect-square lg:aspect-auto lg:h-full lg:min-h-[620px]"
            data-reveal="fade"
          >
            <Image
              src="/images/coffee/render-caramel.jpg"
              alt="FitBasics Caramel Latte instant coffee sachet"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-cream">
        <Container className="py-20 sm:py-28">
          <div
            className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5"
            data-stagger
          >
            {coffee.items.map((item) => (
              <ProductCard key={item.name} item={item} />
            ))}
          </div>
        </Container>
      </section>

      {/* ————— Story III · Kombucha ————— */}
      <section
        className="relative flex min-h-[65svh] items-end overflow-hidden bg-deep"
        data-parallax="14"
      >
        <Image
          src="/images/kombucha/flyer.jpg"
          alt="FitBasics Kombucha — naturally fermented, seven flavours"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-deep via-deep/30 to-transparent"
        />
        <Container className="relative pb-14 pt-44">
          <div data-stagger>
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-sage">
              FitBasics · Story III
            </p>
            <h2 className="mt-4 font-serif text-5xl text-bone sm:text-7xl">
              Naturally Fermented Wellness
            </h2>
          </div>
        </Container>
      </section>

      <section className="bg-cream">
        <Container className="py-20 sm:py-28">
          <div
            className="flex flex-wrap items-end justify-between gap-8"
            data-reveal="up"
          >
            <p className="max-w-xl text-base leading-relaxed text-stone sm:text-lg">
              {kombucha.intro}
            </p>
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-forest/60">
              Naturally Fermented · Probiotic Rich · Gut Friendly
            </p>
          </div>
          <div
            className="mt-14 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4"
            data-stagger
          >
            {kombucha.items.map((item) => (
              <ProductCard key={item.name} item={item} />
            ))}
          </div>
        </Container>
      </section>

      {/* ————— Story IV · Next to Launch ————— */}
      <section className="bg-deep">
        <div className="mx-auto grid max-w-[1600px] items-center lg:grid-cols-2">
          <div
            className="relative aspect-[4/3] overflow-hidden lg:aspect-auto lg:h-full lg:min-h-[560px]"
            data-parallax="10"
          >
            <Image
              src="/images/lifestyle/protein-cookies.jpg"
              alt="FitBasics Protein Cookies — high protein, high fibre"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="px-5 py-20 sm:px-14 sm:py-28 lg:px-20" data-reveal="up">
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-sage">
              FitBasics · Next to Launch
            </p>
            <h2 className="mt-6 font-serif text-4xl leading-[1.08] text-bone sm:text-6xl">
              Protein <span className="italic">Cookies</span>
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-bone/70">
              High-protein, high-fibre better-for-you snacking — the next step
              in an expanding pipeline of nutrition-led products spanning
              breakfast mixes, better-for-you sweeteners and low-carb
              alternatives.
            </p>
          </div>
        </div>
      </section>

      {/* ————— Story V · YM Foods ————— */}
      <section className="bg-ivory">
        <Container className="py-20 sm:py-32">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4" data-reveal="left">
              <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-forest/60">
                YM Foods · Everyday Categories
              </p>
              <h2 className="mt-5 font-serif text-4xl leading-[1.08] text-forest sm:text-6xl">
                Built for
                <br />
                <span className="italic">every day</span>
              </h2>
              <p className="mt-6 text-base leading-relaxed text-stone">
                {ymFoods.intro}
              </p>
              <ul className="mt-8 border-t border-line">
                {ymFoods.items.map((item) => (
                  <li
                    key={item.name}
                    className="flex items-baseline justify-between border-b border-line py-3.5"
                  >
                    <span className="font-serif text-2xl text-forest">
                      {item.name}
                    </span>
                    <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-stone/60">
                      {item.tag}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div
              className="group relative aspect-[16/11] overflow-hidden lg:col-span-7 lg:col-start-6"
              data-reveal="right"
            >
              <Image
                src="/images/lifestyle/ym-foods.jpg"
                alt="The YM Foods everyday range — cookies, cakes, chocolates and snacks"
                fill
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* ————— Story VI · PlanBee ————— */}
      <section className="border-t border-line bg-cream">
        <Container className="py-20 sm:py-32">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div
              className="group relative aspect-[16/11] overflow-hidden lg:col-span-7"
              data-reveal="left"
            >
              <Image
                src="/images/lifestyle/plan-bee.jpg"
                alt="PlanBee premium natural honey jars in golden light"
                fill
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </div>
            <div className="lg:col-span-4 lg:col-start-9" data-reveal="right">
              <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-forest/60">
                PlanBee · The Honey Portfolio
              </p>
              <h2 className="mt-5 font-serif text-4xl leading-[1.08] text-forest sm:text-6xl">
                Purity in
                <br />
                <span className="italic">every drop</span>
              </h2>
              <p className="mt-6 text-base leading-relaxed text-stone">
                {planBee.intro}
              </p>
              <ul className="mt-8 border-t border-line">
                {planBee.items.map((item) => (
                  <li
                    key={item.name}
                    className="border-b border-line py-3.5 font-serif text-2xl text-forest"
                  >
                    {item.name}
                  </li>
                ))}
              </ul>
              <div className="mt-10">
                <Button href="/brands/planbee" variant="outline">
                  About PlanBee
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <CTABand
        title="Interested in Distribution?"
        lede="We are expanding our retail footprint and seeking partners who share our commitment to quality. Join our network."
      />
    </>
  );
}
