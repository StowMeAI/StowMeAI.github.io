"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import { PreviewPhone, reelQuestion, type PreviewScene } from "./preview-phone";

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
    const sticky = section?.querySelector<HTMLElement>(".story-sticky");
    if (!section || !sticky) return;

    const motion = window.matchMedia("(min-height: 650px) and (prefers-reduced-motion: no-preference)");
    let ctx: { revert: () => void } | null = null;
    let setupVersion = 0;

    const destroy = () => {
      ctx?.revert();
      ctx = null;
      section.classList.remove("is-animated");
    };

    const setup = async () => {
      const version = ++setupVersion;
      destroy();
      if (!motion.matches) return;
      try {
        const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
          import("gsap"),
          import("gsap/ScrollTrigger"),
        ]);
        if (version !== setupVersion || !motion.matches) return;
        gsap.registerPlugin(ScrollTrigger);
        const stickyTop = () => Number.parseFloat(getComputedStyle(sticky).top);
        section.classList.add("is-animated");

        const context = gsap.context(() => {}, section);
        ctx = context;
        context.add(() => {
          const sceneEls = gsap.utils.toArray<HTMLElement>(".story-scene");
          const setActive = (index: number) => {
            sceneEls.forEach((scene, i) => {
              scene.classList.toggle("is-active", i === index);
            });
          };
          setActive(0);

          const timeline = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: section,
              start: () => `top ${stickyTop()}px`,
              end: () => `bottom ${stickyTop() + sticky.offsetHeight}px`,
              scrub: true,
              onUpdate: (self) => {
                const progress = self.progress;
                setActive(progress < 1 / 3 ? 0 : progress < 2 / 3 ? 1 : 2);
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
        });
        ScrollTrigger.refresh();
      } catch {
        if (version === setupVersion) destroy();
      }
    };

    void setup();
    const onChange = () => {
      void setup();
    };
    motion.addEventListener("change", onChange);
    return () => {
      setupVersion += 1;
      motion.removeEventListener("change", onChange);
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
    caption: "Save it for later.",
    text: "Keep the link to that lemon ricotta pasta reel.",
    scene: "saved" as const,
  },
  {
    caption: "Ask for it.",
    text: `“${reelQuestion}”`,
    scene: "ask" as const,
  },
  {
    caption: "Get the original back.",
    text: "StowMe brings back the reel you saved.",
    scene: "found" as const,
  },
];

export function ScrollStory() {
  return (
    <ScrollSequence
      id="how-it-works"
      titleId="story-title"
      title="That reel you saved."
      intro="Two weeks later, all you remember is the lemon pasta."
      scenes={scenes}
      phone={(scene, decorative) => <PreviewPhone scene={scene} decorative={decorative} />}
    />
  );
}
