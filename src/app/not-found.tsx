import Link from "next/link";
import Container from "@/components/Container";
import Button from "@/components/Button";
import { Eyebrow } from "@/components/SectionHeading";

const destinations = [
  {
    label: "Home",
    href: "/",
    detail: "The house of brands, from the beginning",
  },
  {
    label: "Brands",
    href: "/brands",
    detail: "FitBasics, YM Foods and PlanBee",
  },
  {
    label: "Products",
    href: "/products",
    detail: "Breads, coffee, kombucha, honey and more",
  },
  {
    label: "Contact",
    href: "/contact",
    detail: "Partnerships, distribution and enquiries",
  },
];

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-ivory">
      {/* Subtle editorial background treatment */}
      <p
        aria-hidden
        className="pointer-events-none absolute -right-10 -top-24 select-none font-serif text-[24rem] italic leading-none text-forest/[0.05] sm:text-[36rem]"
      >
        404
      </p>

      <Container className="relative py-28 sm:py-40">
        <div className="max-w-3xl">
          <Eyebrow>404 — Page Not Found</Eyebrow>
          <h1 className="mt-6 font-serif text-5xl leading-[1.05] text-forest sm:text-7xl">
            This page seems to have
            <br />
            <span className="italic">left the shelf.</span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-relaxed text-stone sm:text-lg">
            The address you followed doesn&apos;t exist or may have moved.
            Everything the house offers is still a step away.
          </p>
        </div>

        <nav aria-label="Suggested destinations" className="mt-16 max-w-2xl">
          <ul>
            {destinations.map((d) => (
              <li key={d.href} className="border-t border-line last:border-b">
                <Link
                  href={d.href}
                  className="group flex items-baseline justify-between gap-6 py-6"
                >
                  <div>
                    <span className="link-underline inline-block font-serif text-3xl text-forest">
                      {d.label}
                    </span>
                    <p className="mt-1 text-sm text-stone">{d.detail}</p>
                  </div>
                  <span
                    aria-hidden
                    className="text-forest transition-transform duration-500 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-14">
          <Button href="/">Back to Home</Button>
        </div>
      </Container>
    </section>
  );
}
