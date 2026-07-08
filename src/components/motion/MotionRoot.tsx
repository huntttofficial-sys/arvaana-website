"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

const REDUCED = "(prefers-reduced-motion: reduce)";

/**
 * Single motion layer for the whole site.
 *
 * Server components opt in to motion purely through data attributes,
 * so no layout, content or styling is touched:
 *
 *   data-hero          — container whose [data-hero-item] children play as an
 *                        intro timeline; [data-hero-media] gets a soft scale/fade reveal
 *   data-reveal        — scroll reveal; value = up | left | right | fade
 *   data-stagger       — scroll reveal that staggers direct children
 *   data-parallax      — subtle scrubbed parallax on the inner image (value = total %)
 *
 * Mounted exactly once in the root layout; route changes only re-run the
 * per-route effect below. One Lenis instance lives for the app lifetime.
 */
export default function MotionRoot({
  children,
}: {
  children: React.ReactNode;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  // Coalesced re-measure entry point shared with the per-route effect.
  const remeasureRef = useRef<(() => void) | null>(null);
  const pathname = usePathname();

  // App-lifetime setup: Lenis, ticker, re-measure pipeline, header behaviour
  useEffect(() => {
    if (window.matchMedia(REDUCED).matches) return;

    const lenis = new Lenis({
      lerp: 0.14,
      wheelMultiplier: 1,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // ——— Re-measure pipeline ———
    // `html` is height:100%, so Lenis's own ResizeObserver on documentElement
    // never fires when content height changes: its scroll limit would stay
    // clamped to a stale page height. All height-invalidating events funnel
    // through this rAF-coalesced function — however many sources request a
    // re-measure in the same frame, Lenis resizes and ScrollTrigger refreshes
    // exactly once on the next frame.
    let rafId = 0;
    let disposed = false;
    const remeasure = () => {
      if (rafId || disposed) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        lenis.resize();
        ScrollTrigger.refresh();
      });
    };
    remeasureRef.current = remeasure;

    // body height is auto (unlike html), so this fires for anything that
    // changes page height: route swaps, late images, embeds, font metrics.
    const bodyObserver = new ResizeObserver(remeasure);
    bodyObserver.observe(document.body);

    // Belt-and-braces for viewport changes; calls coalesce with the observer.
    window.addEventListener("resize", remeasure);
    window.addEventListener("orientationchange", remeasure);
    document.fonts?.ready.then(remeasure).catch(() => {});

    // Sticky header: hide on scroll down, return on scroll up.
    // Keyboard access: if focus moves into the (hidden) header, reveal it.
    const header = document.querySelector("header");
    let headerTrigger: ScrollTrigger | undefined;
    const onHeaderFocus = () => {
      if (header) {
        gsap.to(header, {
          yPercent: 0,
          duration: 0.3,
          ease: "power2.out",
          overwrite: "auto",
        });
      }
    };
    if (header) {
      header.addEventListener("focusin", onHeaderFocus);
      headerTrigger = ScrollTrigger.create({
        start: "top top",
        end: "max",
        onUpdate(self) {
          const pastHero = self.scroll() > 140;
          gsap.to(header, {
            yPercent: pastHero && self.direction === 1 ? -100 : 0,
            duration: 0.45,
            ease: "power3.out",
            overwrite: "auto",
          });
        },
      });
    }

    return () => {
      disposed = true;
      if (rafId) cancelAnimationFrame(rafId);
      remeasureRef.current = null;
      bodyObserver.disconnect();
      window.removeEventListener("resize", remeasure);
      window.removeEventListener("orientationchange", remeasure);
      header?.removeEventListener("focusin", onHeaderFocus);
      headerTrigger?.kill();
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Per-route: page enter, hero timelines, scroll reveals, parallax
  useLayoutEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true, force: true });
      // Synchronous re-measure so the scroll limit is correct for the new
      // route before the next wheel event; the observer pass then coalesces.
      lenisRef.current.resize();
    } else {
      window.scrollTo(0, 0);
    }

    if (window.matchMedia(REDUCED).matches) return;

    const ctx = gsap.context(() => {
      // Page transition: fade + slight upward movement
      gsap.fromTo(
        el,
        { autoAlpha: 0, y: 18 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.6,
          ease: "power2.out",
          clearProps: "transform",
        }
      );

      const mm = gsap.matchMedia();
      mm.add(
        {
          desktop: "(min-width: 768px)",
          mobile: "(max-width: 767.98px)",
        },
        (mctx) => {
          const desktop = Boolean(mctx.conditions?.desktop);

          // Hero timelines — media reveal, then content line-by-line
          el.querySelectorAll<HTMLElement>("[data-hero]").forEach((hero) => {
            const items = hero.querySelectorAll<HTMLElement>(
              "[data-hero-item]"
            );
            const media = hero.querySelectorAll<HTMLElement>(
              "[data-hero-media]"
            );
            const tl = gsap.timeline({
              defaults: { ease: "power3.out" },
              delay: 0.1,
            });
            if (media.length) {
              tl.fromTo(
                media,
                { autoAlpha: 0, scale: 1.06 },
                { autoAlpha: 1, scale: 1, duration: 1.25, ease: "power2.out" },
                0
              );
            }
            if (items.length) {
              tl.fromTo(
                items,
                { autoAlpha: 0, y: 30 },
                { autoAlpha: 1, y: 0, duration: 0.85, stagger: 0.13 },
                media.length ? 0.3 : 0.05
              );
            }
          });

          // Single-element scroll reveals
          el.querySelectorAll<HTMLElement>("[data-reveal]").forEach((node) => {
            const dir = node.dataset.reveal || "up";
            const from: gsap.TweenVars = desktop
              ? dir === "left"
                ? { x: -44 }
                : dir === "right"
                  ? { x: 44 }
                  : dir === "fade"
                    ? {}
                    : { y: 36 }
              : dir === "fade"
                ? {}
                : { y: 24 };
            gsap.fromTo(
              node,
              { autoAlpha: 0, ...from },
              {
                autoAlpha: 1,
                x: 0,
                y: 0,
                duration: 0.95,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: node,
                  start: "top 88%",
                  once: true,
                },
              }
            );
          });

          // Staggered children reveals
          el.querySelectorAll<HTMLElement>("[data-stagger]").forEach(
            (group) => {
              const children = Array.from(group.children);
              if (!children.length) return;
              gsap.fromTo(
                children,
                { autoAlpha: 0, y: 26 },
                {
                  autoAlpha: 1,
                  y: 0,
                  duration: 0.8,
                  ease: "power3.out",
                  stagger: desktop ? 0.09 : 0.06,
                  scrollTrigger: {
                    trigger: group,
                    start: "top 87%",
                    once: true,
                  },
                }
              );
            }
          );

          // Scrubbed parallax — desktop only, imagery only
          if (desktop) {
            el.querySelectorAll<HTMLElement>("[data-parallax]").forEach(
              (node) => {
                const total = parseFloat(node.dataset.parallax || "10");
                const target = node.querySelector("img") ?? node;
                gsap.fromTo(
                  target,
                  { yPercent: -total / 2, scale: 1.12 },
                  {
                    yPercent: total / 2,
                    scale: 1.12,
                    ease: "none",
                    scrollTrigger: {
                      trigger: node,
                      start: "top bottom",
                      end: "bottom top",
                      scrub: true,
                    },
                  }
                );
              }
            );
          }
        }
      );
    }, el);

    // One coalesced re-measure after the new route's layout commits. The
    // body ResizeObserver usually also fires here; both collapse into a
    // single lenis.resize() + ScrollTrigger.refresh() on the next frame.
    remeasureRef.current?.();

    return () => ctx.revert();
  }, [pathname]);

  return <div ref={containerRef}>{children}</div>;
}
