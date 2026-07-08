"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

/**
 * Minimal first-visit veil: wordmark breathes in, veil lifts away.
 * Total ≤ 950ms, pointer-events disabled throughout, shown once per session.
 */
export default function IntroVeil() {
  const veilRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const veil = veilRef.current;
    if (!veil) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced || sessionStorage.getItem("arvaana-intro")) {
      veil.style.display = "none";
      return;
    }
    sessionStorage.setItem("arvaana-intro", "1");

    const tl = gsap.timeline({
      onComplete: () => {
        veil.style.display = "none";
      },
    });
    tl.fromTo(
      wordRef.current,
      { autoAlpha: 0, y: 14 },
      { autoAlpha: 1, y: 0, duration: 0.35, ease: "power2.out" }
    )
      .to(wordRef.current, {
        autoAlpha: 0,
        y: -10,
        duration: 0.25,
        ease: "power2.in",
        delay: 0.15,
      })
      .to(veilRef.current, {
        clipPath: "inset(0 0 100% 0)",
        duration: 0.45,
        ease: "power3.inOut",
      });

    return () => {
      tl.kill();
      veil.style.display = "none";
    };
  }, []);

  return (
    <div
      ref={veilRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[100] flex items-center justify-center bg-cream"
      style={{ clipPath: "inset(0 0 0% 0)" }}
    >
      <p
        ref={wordRef}
        className="font-serif text-3xl text-forest opacity-0 sm:text-4xl"
      >
        Arvaana <span className="italic">Ventures</span>
      </p>
    </div>
  );
}
