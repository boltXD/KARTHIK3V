import { useLayoutEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  BezierCurve,
  CubeFocus,
  FrameCorners,
  Pause,
  Play,
  ShieldCheck,
  SlidersHorizontal,
  Stack,
  Waveform,
} from "@phosphor-icons/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const beats = [
  {
    kicker: "01 / FRONT PLATE",
    title: "The bottle starts flat, centered, and label-forward.",
    copy: "The first frame locks the FBK mark, gold type, brown textured cap, and smoky amber glass into a clean studio plate.",
  },
  {
    kicker: "02 / SCRUBBED VIDEO",
    title: "Scroll becomes the five-second product film.",
    copy: "The Kling clip is paused by default and the timeline advances only when the user scrolls through the pinned section.",
  },
  {
    kicker: "03 / ROTATE",
    title: "The stage rotates around the bottle as it moves forward.",
    copy: "A 3D transform adds a controlled yaw, pitch, and tiny roll on top of the video so the bottle feels physically staged.",
  },
  {
    kicker: "04 / ZOOM",
    title: "The final frame lands closer, warmer, and more premium.",
    copy: "Scale and light intensity ramp with scroll progress, creating a luxury push-in without asking Kling to over-rotate the product.",
  },
];

const features = [
  {
    icon: FrameCorners,
    label: "Canvas Normalization",
    title: "Matched 1280 by 720 plates",
    text: "The start and end perfume frames share the same canvas so scroll motion does not jump or reframe.",
  },
  {
    icon: Waveform,
    label: "Hero Loop",
    title: "Perfume motion mp4",
    text: "The page uses `/assets/perfume/perfume-motion.mp4` as the scrubbed cinematic source.",
  },
  {
    icon: Stack,
    label: "Scroll Sequence",
    title: "Pinned product theater",
    text: "A tall parent keeps the visual stage sticky while scroll controls the product film timeline.",
  },
  {
    icon: SlidersHorizontal,
    label: "Motion Controls",
    title: "Rotate and zoom variables",
    text: "Scroll progress drives `rotateY`, `rotateX`, `rotateZ`, scale, glow, and video time together.",
  },
  {
    icon: CubeFocus,
    label: "Asset Masking",
    title: "Light inward fade",
    text: "Subtle edge masks blend the dark perfume studio plate into the page background.",
  },
  {
    icon: ShieldCheck,
    label: "Secret Handling",
    title: "Runtime-only fal key",
    text: "The generator checks `FAL_KEY`, uploads the still, downloads the clip, and keeps secrets out of source.",
  },
];

function App() {
  const rootRef = useRef(null);
  const stopRef = useRef(null);
  const sequenceVideoRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [videoReady, setVideoReady] = useState(true);
  const [sequenceVideoReady, setSequenceVideoReady] = useState(true);

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      document.querySelectorAll("[data-reveal]").forEach((element, index) => {
        element.style.setProperty("--reveal-delay", `${Math.min(index * 70, 420)}ms`);
      });

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) entry.target.classList.add("is-visible");
          });
        },
        { threshold: 0.18 },
      );

      document.querySelectorAll("[data-reveal]").forEach((element) => observer.observe(element));

      if (!reduceMotion && stopRef.current) {
        const section = stopRef.current;
        const scene = section.querySelector(".sequence-visual");
        const video = sequenceVideoRef.current;

        ScrollTrigger.create({
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.55,
          onUpdate: (self) => {
            const progress = Number(self.progress.toFixed(4));
            const active = Math.min(beats.length - 1, Math.floor(progress * beats.length));
            section.style.setProperty("--scene-progress", progress);
            scene?.style.setProperty("--scene-progress", progress);
            section.dataset.activeBeat = String(active);
            if (video?.duration) {
              video.currentTime = video.duration * progress;
            }
          },
        });
      }

      return () => {
        observer.disconnect();
        ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      };
    }, rootRef);

    return () => context.revert();
  }, []);

  return (
    <main className="site-shell" ref={rootRef}>
      <div className="grain" aria-hidden="true" />
      <Nav menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      <section className="hero-section" id="top">
        <div className="hero-copy" data-reveal>
          <span className="eyebrow">FBK PERFUME MOTION</span>
          <h1>Scroll the bottle into a luxury close-up.</h1>
          <p>
            A scroll-scrubbed product film for the FBK FragrancesByKaz bottle, with Kling video, layered 3D rotation,
            and a zoom ramp tied directly to the page.
          </p>
          <div className="hero-actions" aria-label="Primary actions">
            <a className="button primary-button" href="#stop-scroll">
              <span>Watch the sequence</span>
              <span className="button-orbit" aria-hidden="true">
                <ArrowUpRight weight="light" />
              </span>
            </a>
            <a className="button ghost-button" href="#pipeline">
              <Play weight="light" />
              <span>Inspect pipeline</span>
            </a>
          </div>
        </div>

        <div className="hero-stage" data-reveal>
          <div className="stage-shell">
            <div className="stage-core">
              <div className="video-mask">
                {videoReady && (
                  <video
                    className="hero-video"
                    autoPlay
                    muted
                    loop
                    playsInline
                    poster="/assets/perfume/start-1280x720.png"
                    src="/assets/perfume/perfume-motion.mp4"
                    onError={() => setVideoReady(false)}
                  />
                )}
                <img
                  className={videoReady ? "hero-still under-video" : "hero-still"}
                  src="/assets/perfume/start-1280x720.png"
                  alt=""
                />
              </div>
              <div className="stage-readout">
                <span>i2v.standard</span>
                <span>05s loop</span>
                <span>16:9 source</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="marquee-band" aria-label="Motion principles">
        <div className="marquee-track">
          <span>source still</span>
          <span>perfume film</span>
          <span>sticky stage</span>
          <span>scroll scrub</span>
          <span>rotate on scroll</span>
          <span>reduced motion</span>
          <span>source still</span>
          <span>perfume film</span>
          <span>sticky stage</span>
          <span>scroll scrub</span>
          <span>zoom ramp</span>
          <span>reduced motion</span>
        </div>
      </section>

      <section className="stop-scroll" id="stop-scroll" ref={stopRef} data-active-beat="0">
        <div className="sticky-stage">
          <div className="sequence-copy" data-reveal>
            {beats.map((beat, index) => (
              <article className="beat" data-beat={index} key={beat.kicker}>
                <span>{beat.kicker}</span>
                <h2>{beat.title}</h2>
                <p>{beat.copy}</p>
              </article>
            ))}
          </div>

          <div className="sequence-visual perfume-scroll-visual" aria-hidden="true">
            <div className="sequence-frame perfume-frame">
              <div className="perfume-depth-grid" />
              <div className="perfume-orbit" />
              <div className="perfume-media-shell">
                {sequenceVideoReady ? (
                  <video
                    ref={sequenceVideoRef}
                    className="perfume-sequence-video"
                    muted
                    playsInline
                    preload="auto"
                    poster="/assets/perfume/start-1280x720.png"
                    src="/assets/perfume/perfume-motion.mp4"
                    onLoadedMetadata={(event) => {
                      event.currentTarget.pause();
                      event.currentTarget.currentTime = 0;
                    }}
                    onError={() => setSequenceVideoReady(false)}
                  />
                ) : (
                  <img
                    className="perfume-sequence-video"
                    src="/assets/perfume/start-1280x720.png"
                    alt=""
                  />
                )}
                <img className="perfume-end-frame" src="/assets/perfume/end-1280x720.png" alt="" />
              </div>
              <div className="perfume-light-sweep" />
              <div className="timeline-readout">
                <span>ROTATE + ZOOM</span>
                <strong>05s</strong>
                <i />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pipeline-section" id="pipeline">
        <div className="section-heading" data-reveal>
          <span className="eyebrow">PRODUCTION SHAPE</span>
          <h2>Everything is wired for real motion assets.</h2>
          <p>
            The perfume start and end images are normalized, the Kling clip is saved in public assets, and the page
            adds scroll-driven rotation and zoom on top of the generated motion.
          </p>
        </div>

        <div className="feature-grid">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <article className="feature-shell" data-reveal key={feature.title}>
                <div className="feature-card">
                  <div className="feature-icon" aria-hidden="true">
                    <Icon weight="light" />
                  </div>
                  <span>{feature.label}</span>
                  <h3>{feature.title}</h3>
                  <p>{feature.text}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="command-section" data-reveal>
        <div className="command-copy">
          <span className="eyebrow">LOCAL COMMANDS</span>
          <h2>One command for the still, one for Kling.</h2>
        </div>
        <div className="command-panel">
          <div className="command-line">
            <span>01</span>
            <code>npm run asset:still</code>
          </div>
          <div className="command-line">
            <span>02</span>
            <code>npm run asset:perfume-motion</code>
          </div>
          <div className="command-note">
            <Pause weight="light" />
            <p>
              `asset:kling` fails fast unless `FAL_KEY` exists in the command environment. The key never belongs in
              committed files.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

function Nav({ menuOpen, setMenuOpen }) {
  return (
    <>
      <header className="fluid-nav">
        <a className="brand-mark" href="#top" aria-label="Motion Studio home">
          <span />
          <strong>Motion</strong>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#stop-scroll">Sequence</a>
          <a href="#pipeline">Pipeline</a>
          <a href="#top">Hero</a>
        </nav>
        <button
          className={`menu-toggle ${menuOpen ? "is-open" : ""}`}
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
      </header>

      <div className={`menu-overlay ${menuOpen ? "is-open" : ""}`} aria-hidden={!menuOpen}>
        <a href="#top" onClick={() => setMenuOpen(false)}>
          Hero
        </a>
        <a href="#stop-scroll" onClick={() => setMenuOpen(false)}>
          Stop Scroll
        </a>
        <a href="#pipeline" onClick={() => setMenuOpen(false)}>
          Pipeline
        </a>
        <BezierCurve weight="light" aria-hidden="true" />
      </div>
    </>
  );
}

export default App;
