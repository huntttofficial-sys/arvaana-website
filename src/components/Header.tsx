"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { nav } from "@/lib/site";
import Container from "./Container";

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-cream/95 backdrop-blur-sm">
      <Container>
        <div className="flex h-16 items-center justify-between sm:h-20">
          <Link href="/" className="shrink-0" onClick={() => setOpen(false)}>
            <Image
              src="/logos/arvaana.png"
              alt="Arvaana Ventures Private Limited"
              width={180}
              height={50}
              priority
              className="h-9 w-auto sm:h-11"
            />
          </Link>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
            {nav.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`link-underline text-[12px] font-medium uppercase tracking-[0.16em] transition-colors duration-300 ${
                    active
                      ? "is-active text-forest"
                      : "text-stone hover:text-forest"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/contact"
              className="border border-forest px-5 py-2.5 text-[12px] font-medium uppercase tracking-[0.16em] text-forest transition-colors duration-300 hover:bg-forest hover:text-bone"
            >
              Partner With Us
            </Link>
          </nav>

          <button
            type="button"
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Toggle navigation menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span
              className={`h-px w-6 bg-forest transition-transform duration-300 ${
                open ? "translate-y-[3.5px] rotate-45" : ""
              }`}
            />
            <span
              className={`h-px w-6 bg-forest transition-transform duration-300 ${
                open ? "-translate-y-[3.5px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </Container>

      {open && (
        <nav
          id="mobile-menu"
          className="animate-menu-in border-t border-line bg-cream lg:hidden"
          aria-label="Mobile"
        >
          <Container className="flex flex-col py-4">
            {nav.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className="border-b border-line/60 py-3.5 text-[13px] font-medium uppercase tracking-[0.16em] text-forest last:border-0"
                >
                  {item.label}
                </Link>
              );
            })}
          </Container>
        </nav>
      )}
    </header>
  );
}
