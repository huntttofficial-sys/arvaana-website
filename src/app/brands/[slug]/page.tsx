import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Container from "@/components/Container";
import SectionHeading, { Eyebrow } from "@/components/SectionHeading";
import Button from "@/components/Button";
import CTABand from "@/components/CTABand";
import JsonLd from "@/components/JsonLd";
import { brandSchema, breadcrumbSchema, productListSchema } from "@/lib/schema";
import { brands, getBrand } from "@/lib/brands";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return brands.map((brand) => ({ slug: brand.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const brand = getBrand(slug);
  if (!brand) return {};
  return {
    title: `${brand.name} — ${brand.segment}`,
    description: brand.summary,
    alternates: { canonical: `/brands/${brand.slug}` },
    openGraph: {
      title: `${brand.name} — ${brand.segment}`,
      description: brand.summary,
      url: `/brands/${brand.slug}`,
      ...(brand.image ? { images: [{ url: brand.image }] } : {}),
    },
  };
}

export default async function BrandPage({ params }: Props) {
  const { slug } = await params;
  const brand = getBrand(slug);
  if (!brand) notFound();

  const others = brands.filter((b) => b.slug !== brand.slug);
  const schema = brandSchema(brand.slug);

  return (
    <>
      {schema && <JsonLd data={schema} />}
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Brands", path: "/brands" },
          { name: brand.name, path: `/brands/${brand.slug}` },
        ])}
      />
      <JsonLd
        data={productListSchema(
          `/brands/${brand.slug}`,
          brand.products.map((p) => ({
            name: `${brand.name} ${p.name}`,
            brand: brand.name,
            image: p.image,
          }))
        )}
      />
      {/* Hero */}
      <section className="border-b border-line bg-ivory">
        <Container
          className="grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-2"
          data-hero
        >
          <div data-stagger>
            <nav aria-label="Breadcrumb" className="mb-6">
              <Link
                href="/brands"
                className="text-[11px] font-medium uppercase tracking-[0.2em] text-stone transition-colors duration-300 hover:text-forest"
              >
                ← All Brands
              </Link>
            </nav>
            <Eyebrow>{brand.segment}</Eyebrow>
            <div className="mt-5 flex h-14 items-center">
              <Image
                src={brand.logo}
                alt={`${brand.name} logo`}
                width={brand.logoSize.width}
                height={brand.logoSize.height}
                style={{ height: "100%", width: "auto" }}
                className="object-contain object-left"
              />
            </div>
            <h1 className="mt-6 font-serif text-4xl leading-[1.1] text-forest sm:text-5xl">
              {brand.summary.split("—")[0].trim()}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-stone">
              {brand.description}
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Button href="/products">View Products</Button>
              <Button href="/contact" variant="outline">
                Business Enquiry
              </Button>
            </div>
          </div>
          {brand.image && (
            <div
              className="relative aspect-[4/3] overflow-hidden"
              data-hero-media
            >
              <Image
                src={brand.image}
                alt={`${brand.name} products`}
                fill
                priority
                fetchPriority="high"
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          )}
        </Container>
      </section>

      {/* Highlights */}
      <section className="bg-cream">
        <Container className="py-20 sm:py-28">
          <SectionHeading
            eyebrow={
              brand.slug === "fitbasics"
                ? "Core Brand Philosophy"
                : brand.slug === "ym-foods"
                  ? "Product Categories"
                  : "Product Portfolio"
            }
            title={
              brand.slug === "fitbasics"
                ? "Nutrition made practical"
                : brand.slug === "ym-foods"
                  ? "Built for scale"
                  : "Purity in every drop"
            }
            align="center"
          />
          <div
            className="mx-auto mt-12 grid max-w-4xl gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3"
            data-stagger
          >
            {brand.highlights.map((highlight) => (
              <div
                key={highlight}
                className="bg-ivory p-7 text-center transition-colors duration-300 hover:bg-bone/60"
              >
                <p className="font-serif text-lg leading-snug text-forest">
                  {highlight}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Product lines */}
      <section className="border-y border-line bg-ivory">
        <Container className="py-20 sm:py-28">
          <SectionHeading
            eyebrow="The Range"
            title={`What ${brand.name} makes`}
          />
          <div className="mt-12 space-y-6">
            {brand.products.map((product, i) => (
              <div
                key={product.name}
                className="grid gap-8 border border-line bg-cream p-8 md:grid-cols-12 md:items-center"
                data-reveal={i % 2 === 1 ? "right" : "left"}
              >
                {product.image && (
                  <div
                    className={`relative aspect-[4/3] overflow-hidden md:col-span-4 ${
                      i % 2 === 1 ? "md:order-last" : ""
                    }`}
                  >
                    <Image
                      src={product.image}
                      alt={`${brand.name} ${product.name}`}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                )}
                <div
                  className={product.image ? "md:col-span-8" : "md:col-span-12"}
                >
                  <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-forest/50">
                    {product.category}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl text-forest">
                    {product.name}
                  </h3>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-stone">
                    {product.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Channels */}
      {brand.channels && (
        <section className="bg-forest">
          <Container className="py-20 sm:py-28">
            <SectionHeading
              eyebrow="Route to Market"
              title="Target Channels"
              tone="light"
              align="center"
            />
            <ul
              className="mx-auto mt-12 flex max-w-3xl flex-wrap justify-center gap-3"
              data-stagger
            >
              {brand.channels.map((channel) => (
                <li
                  key={channel}
                  className="border border-bone/25 px-5 py-2.5 text-sm text-bone/85"
                >
                  {channel}
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      {/* Other brands */}
      <section className="bg-cream">
        <Container className="py-20 sm:py-28">
          <SectionHeading eyebrow="Keep Exploring" title="More from the house" />
          <div className="mt-10 grid gap-6 md:grid-cols-2" data-stagger>
            {others.map((other) => (
              <Link
                key={other.slug}
                href={`/brands/${other.slug}`}
                className="group border border-line bg-ivory p-8 transition-shadow duration-300 hover:shadow-[0_16px_40px_-20px_rgba(14,36,26,0.35)]"
              >
                <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-forest/50">
                  {other.segment}
                </p>
                <h3 className="mt-2 font-serif text-2xl text-forest">
                  {other.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-stone">
                  {other.summary}
                </p>
                <span className="mt-5 inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.16em] text-forest">
                  Explore Brand
                  <span
                    aria-hidden
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </span>
              </Link>
            ))}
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
