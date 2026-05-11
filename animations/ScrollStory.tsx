"use client";

import { ReactNode, useEffect, useRef } from "react";

export function ScrollStory({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cleanup: (() => void) | undefined;

    async function init() {
      const gsapModule = await import("gsap");
      const scrollTriggerModule = await import("gsap/ScrollTrigger");
      const gsap = gsapModule.gsap;
      const ScrollTrigger = scrollTriggerModule.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>("[data-story-panel]").forEach((panel) => {
          gsap.fromTo(
            panel,
            { opacity: 0.38, y: 42, scale: 0.96 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              ease: "power3.out",
              scrollTrigger: {
                trigger: panel,
                start: "top 72%",
                end: "bottom 48%",
                scrub: 0.65
              }
            }
          );
        });

        gsap.to("[data-eco-line]", {
          strokeDashoffset: 0,
          scrollTrigger: {
            trigger: ref.current,
            start: "top 70%",
            end: "bottom 45%",
            scrub: true
          }
        });
      }, ref);

      cleanup = () => ctx.revert();
    }

    init();
    return () => cleanup?.();
  }, []);

  return <div ref={ref}>{children}</div>;
}
