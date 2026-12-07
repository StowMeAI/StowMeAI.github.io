"use client";

import { useLayoutEffect, useRef } from "react";
import { PreviewPhone } from "./preview-phone";

const scenes = [
  {
    caption: "Worth keeping.",
    text: "A photo of the workshop notice is saved as you saw it: Repair Workshop, Saturday, 10:30 AM, Studio 4.",
    scene: "saved" as const,
  },
  {
    caption: "The useful details, within reach.",
    text: "The words on the notice become visible, followed by a short summary.",
    scene: "details" as const,
  },
  {
    caption: "There when you need it.",
    text: "A search for “repair workshop” brings that same notice back.",
    scene: "found" as const,
  },
];

export function ScrollStory() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const wide = window.matchMedia("(min-width: 960px)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let ctx: { revert: () => void } | null = null;
    let cancelled = false;

    const destroy = () => {
      ctx?.revert();
      ctx = null;
    };

    const setup = async () => {
      destroy();
      section.classList.remove("story-static");
      if (cancelled || !wide.matches || reduce.matches) return;
      try {
        const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
          import("gsap"),
          import("gsap/ScrollTrigger"),
        ]);
        if (cancelled || !wide.matches || reduce.matches) return;
        gsap.registerPlugin(ScrollTrigger);
        const headerHeight =
          getComputedStyle(document.documentElement).getPropertyValue("--header-h").trim() || "4.5rem";

        ctx = gsap.context(() => {
          const sceneEls = gsap.utils.toArray<HTMLElement>(".story-scene");
          const setActive = (index: number) => {
            sceneEls.forEach((scene, i) => {
              scene.classList.toggle("is-active", i === index);
              scene.classList.toggle("is-inactive", i !== index);
            });
          };
          setActive(0);

          const timeline = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: section,
              start: `top ${headerHeight}`,
              end: "bottom bottom",
              scrub: true,
              onUpdate: (self) => {
                const progress = self.progress;
                setActive(progress < 0.34 ? 0 : progress < 0.67 ? 1 : 2);
              },
            },
          });

          timeline
            .to(".story-stage .layer-saved", { autoAlpha: 0, y: -16, duration: 0.4 }, 1)
            .fromTo(".story-stage .layer-details", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 }, 1)
            .fromTo(".story-stage .ocr-line", { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, stagger: 0.08, duration: 0.22 }, 1.2)
            .fromTo(".story-stage .summary", { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.28 }, 1.62)
            .to(".story-stage .layer-details", { autoAlpha: 0, duration: 0.36 }, 2)
            .fromTo(".story-stage .layer-found", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.36 }, 2)
            .fromTo(".story-stage .search-result", { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.28 }, 2.22)
            .to({}, { duration: 0.01 }, 3);
        }, section);
        ScrollTrigger.refresh();
      } catch {
        if (!cancelled) section.classList.add("story-static");
      }
    };

    void setup();
    const onChange = () => {
      void setup();
    };
    wide.addEventListener("change", onChange);
    reduce.addEventListener("change", onChange);
    return () => {
      cancelled = true;
      wide.removeEventListener("change", onChange);
      reduce.removeEventListener("change", onChange);
      destroy();
    };
  }, []);

  return (
    <section className="story" id="how-it-works" ref={sectionRef} aria-labelledby="story-title">
      <div className="story-sticky">
        <div className="wrap story-grid">
          <div className="story-copy">
            <h2 id="story-title">One notice, kept.</h2>
            <p className="story-intro">A workshop notice is saved, read, and then found again.</p>
            <div className="story-scenes">
              {scenes.map((scene) => (
                <article className="story-scene" key={scene.scene} data-scene={scene.scene}>
                  <h3>{scene.caption}</h3>
                  <p>{scene.text}</p>
                  <figure className="scene-figure">
                    <PreviewPhone scene={scene.scene} />
                    <figcaption className="sample-label">Sample preview</figcaption>
                  </figure>
                </article>
              ))}
            </div>
          </div>
          <div className="story-stage" aria-hidden="true">
            <PreviewPhone scene="all" decorative />
            <p className="sample-label">Sample preview</p>
          </div>
        </div>
      </div>
    </section>
  );
}
