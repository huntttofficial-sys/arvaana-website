import type { Metadata } from "next";
import Container from "@/components/Container";
import PageHero from "@/components/PageHero";
import { Eyebrow } from "@/components/SectionHeading";
import JsonLd from "@/components/JsonLd";
import { webPageSchema, breadcrumbSchema } from "@/lib/schema";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Arvaana Ventures — partnerships, distribution, retail and investor enquiries.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact — Arvaana Ventures",
    description:
      "Partnerships, distribution, retail and investor enquiries.",
    url: "/contact",
  },
};

const enquiryTypes = [
  {
    title: "Distribution & Retail",
    detail:
      "Stock our brands, join our wholesale network or bring Arvaana products to your shelves.",
  },
  {
    title: "Investors & Strategic Partners",
    detail:
      "Explore the investment case behind a balanced, growing house of consumer brands.",
  },
  {
    title: "General Enquiries",
    detail:
      "Questions about our brands, products or the company — we'd love to hear from you.",
  },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={webPageSchema({
          path: "/contact",
          title: "Contact — Arvaana Ventures",
          description:
            "Partnerships, distribution, retail and investor enquiries.",
          type: "ContactPage",
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <PageHero
        eyebrow="Contact"
        title="Partner with Arvaana"
        lede="Whether you are a retailer, distributor, investor or strategic partner, let's explore how we can collaborate to build better brands."
      />

      <section className="bg-cream">
        <Container className="grid gap-14 py-20 sm:py-28 lg:grid-cols-12">
          {/* Contact details */}
          <div className="lg:col-span-5">
            <Eyebrow>Reach Us</Eyebrow>
            <h2 className="mt-3 font-serif text-3xl leading-tight text-forest">
              We&apos;d love to hear from you
            </h2>

            <dl className="mt-10 space-y-8">
              <div>
                <dt className="text-[11px] font-medium uppercase tracking-[0.22em] text-forest/60">
                  Email
                </dt>
                <dd className="mt-2">
                  <a
                    href={`mailto:${site.email}`}
                    className="break-all text-lg text-ink transition-colors duration-300 hover:text-forest"
                  >
                    {site.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-medium uppercase tracking-[0.22em] text-forest/60">
                  Phone
                </dt>
                <dd className="mt-2 space-y-1">
                  {site.phones.map((phone) => (
                    <p key={phone}>
                      <a
                        href={`tel:${phone.replace(/\s/g, "")}`}
                        className="text-lg text-ink transition-colors duration-300 hover:text-forest"
                      >
                        {phone}
                      </a>
                    </p>
                  ))}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-medium uppercase tracking-[0.22em] text-forest/60">
                  Registered Office
                </dt>
                <dd className="mt-2 max-w-xs text-base leading-relaxed text-stone">
                  {site.address}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-medium uppercase tracking-[0.22em] text-forest/60">
                  Founder & Director
                </dt>
                <dd className="mt-2 text-base text-stone">
                  {site.founder.name}
                </dd>
              </div>
            </dl>
          </div>

          {/* Enquiry types */}
          <div className="lg:col-span-6 lg:col-start-7">
            <div className="space-y-5">
              {enquiryTypes.map((type) => (
                <a
                  key={type.title}
                  href={`mailto:${site.email}?subject=${encodeURIComponent(
                    `${type.title} — Enquiry`
                  )}`}
                  className="group block border border-line bg-ivory p-8 transition-shadow duration-300 hover:shadow-[0_16px_40px_-20px_rgba(14,36,26,0.35)]"
                >
                  <h3 className="font-serif text-xl text-forest">
                    {type.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-stone">
                    {type.detail}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.16em] text-forest">
                    Write to Us
                    <span
                      aria-hidden
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
