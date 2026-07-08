import Link from "next/link";
import Image from "next/image";
import { site, nav } from "@/lib/site";
import { brands } from "@/lib/brands";
import Container from "./Container";

export default function Footer() {
  return (
    <footer className="bg-deep text-bone">
      <Container className="py-16 sm:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Image
              src="/logos/arvaana.png"
              alt="Arvaana Ventures"
              width={170}
              height={47}
              className="h-10 w-auto brightness-0 invert"
            />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-bone/60">
              {site.description}
            </p>
          </div>

          <div className="md:col-span-2">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-sage">
              Navigate
            </p>
            <ul className="mt-4 space-y-2.5">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-bone/70 transition-colors duration-300 hover:text-bone"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-sage">
              Brands
            </p>
            <ul className="mt-4 space-y-2.5">
              {brands.map((brand) => (
                <li key={brand.slug}>
                  <Link
                    href={`/brands/${brand.slug}`}
                    className="text-sm text-bone/70 transition-colors duration-300 hover:text-bone"
                  >
                    {brand.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-sage">
              Contact
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-bone/70">
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="break-all transition-colors duration-300 hover:text-bone"
                >
                  {site.email}
                </a>
              </li>
              {site.phones.map((phone) => (
                <li key={phone}>
                  <a
                    href={`tel:${phone.replace(/\s/g, "")}`}
                    className="transition-colors duration-300 hover:text-bone"
                  >
                    {phone}
                  </a>
                </li>
              ))}
              <li className="pt-1 leading-relaxed">{site.address}</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-bone/10 pt-8 text-xs text-bone/40 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.legalName}. All rights reserved.
          </p>
          <p className="uppercase tracking-[0.18em]">{site.tagline}</p>
        </div>
      </Container>
    </footer>
  );
}
