"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import { PreviewPhone, type PreviewScene } from "./preview-phone";

export type StoryScene = {
  caption: string;
  text: string;
  scene: Exclude<PreviewScene, "all">;
};

export function ScrollSequence({
  id,
  titleId,
  title,
  intro,
  scenes,
  phone,
}: {
  id: string;
  titleId: string;
  title: string;
  intro: string;
  scenes: StoryScene[];
  phone: (scene: PreviewScene, decorative?: boolean) => ReactNode;
}) {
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
            .fromTo(".story-stage .layer-ask", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 }, 1)
            .fromTo(".story-stage .layer-ask .ask-bubble", { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.28 }, 1.15)
            .to(".story-stage .layer-ask", { autoAlpha: 0, duration: 0.36 }, 2)
            .fromTo(".story-stage .layer-found", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.36 }, 2)
            .fromTo(".story-stage .story-reply", { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.28 }, 2.22)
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
    <section className="story" id={id} ref={sectionRef} aria-labelledby={titleId}>
      <div className="story-sticky">
        <div className="wrap story-grid">
          <div className="story-copy">
            <h2 id={titleId}>{title}</h2>
            <p className="story-intro">{intro}</p>
            <div className="story-scenes">
              {scenes.map((scene) => (
                <article className="story-scene" key={scene.scene} data-scene={scene.scene}>
                  <h3>{scene.caption}</h3>
                  <p>{scene.text}</p>
                  <figure className="scene-figure">
                    {phone(scene.scene)}
                    <figcaption className="sample-label">Sample preview</figcaption>
                  </figure>
                </article>
              ))}
            </div>
          </div>
          <div className="story-stage" aria-hidden="true">
            {phone("all", true)}
            <p className="sample-label">Sample preview</p>
          </div>
        </div>
      </div>
    </section>
  );
}

const scenes = [
  {
    caption: "You save the reel.",
    text: "Lemon ricotta pasta stays in StowMe as the reel you kept.",
    scene: "saved" as const,
  },
  {
    caption: "You ask for it your way.",
    text: "“Hey, I saved some lemon recipe a couple weeks ago, where is it?”",
    scene: "ask" as const,
  },
  {
    caption: "That reel comes back.",
    text: "StowMe answers, “Here’s the reel from a couple weeks ago,” and shows that same reel.",
    scene: "found" as const,
  },
];

export function ScrollStory() {
  return (
    <ScrollSequence
      id="how-it-works"
      titleId="story-title"
      title="Ask, and the reel comes back."
      intro="You save a lemon recipe reel. A couple of weeks later you ask where it went, and StowMe returns that reel."
      scenes={scenes}
      phone={(scene, decorative) => <PreviewPhone scene={scene} decorative={decorative} />}
    />
  );
}
