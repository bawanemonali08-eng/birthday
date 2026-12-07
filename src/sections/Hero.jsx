import { useRef } from "react";
import { CONFIG } from "../config";
import { clamp, mr, reduce, useScrub } from "../lib/engine";
import { Divider } from "../components/ui";
import { Mandala, Toran } from "../components/Ornaments";

/* सीन १ : आरंभ */
export default function Hero() {
  const root = useRef(), mand = useRef(), content = useRef();
  useScrub(root, "out", (p) => {
    content.current.style.transform = `translate3d(0,${p * 150}px,0)`;
    content.current.style.opacity = String(clamp(1 - p * 1.5));
    mand.current.style.transform = `translate(-50%,-50%) rotate(${p * 100}deg) scale(${1 + p * 0.5})`;
  });
  const d = CONFIG.display;
  return (
    <section id="s-hero" ref={root} className="relative flex min-h-[100svh] flex-col overflow-hidden">
      <div
        ref={mand}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[150vmin] w-[150vmin] opacity-[.28]"
        style={{ transform: "translate(-50%,-50%)" }}
      >
        <div className="spin h-full w-full"><Mandala /></div>
      </div>
      <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(60% 45% at 50% 48%, rgba(245,182,10,.16), transparent 70%)" }} />
      <div className="relative overflow-hidden"><Toran /></div>

      <div ref={content} className="gutter relative flex flex-1 flex-col items-center justify-center pb-24 pt-4 text-center" style={{ "--t0": reduce ? "0s" : "2.2s" }}>
        <p className="hero-in font-serif text-xl text-gold sm:text-2xl" style={{ "--i": 0 }}>॥ श्री गणेशाय नमः ॥</p>
        <p className="hero-in mt-4 font-serif text-2xl italic text-ivory/85 sm:text-3xl" style={{ "--i": 1 }}>सस्नेह निमंत्रण</p>
        <h1 className="mt-5 font-display text-[clamp(4.2rem,19vw,11.5rem)] leading-[1.4]">
          <span className="hero-in mb-2 block text-[.28em] leading-none text-ivory/80" style={{ "--i": 2 }}>{CONFIG.title}</span>
          <span className="name-in gold-text px-[.1em]">{CONFIG.name}</span>
        </h1>
        <div className="hero-in" style={{ "--i": 5 }}><Divider className="mt-1" /></div>
        <p className="hero-in mt-5 font-display text-2xl leading-[1.6] text-ivory sm:text-4xl" style={{ "--i": 6 }}>
          यांचा <span className="text-haldi">{mr(CONFIG.age)} वा</span> {CONFIG.eventTitle}
        </p>
        <p className="hero-in glass mt-6 inline-flex flex-wrap justify-center gap-x-3 gap-y-1 rounded-full px-6 py-2 text-lg" style={{ "--i": 8 }}>
          <span>{d.weekday}, {d.day} {d.month} {d.year}</span>
          <span className="text-gold">•</span>
          <span>{d.time}</span>
        </p>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
        <div className="hero-in flex flex-col items-center gap-2 text-ivory/70" style={{ "--t0": reduce ? "0s" : "4s" }}>
          <span>खाली स्क्रोल करा</span>
          <span className="relative block h-10 w-6 rounded-full border border-gold/70">
            <span className="cue absolute left-1/2 top-2 -ml-[2px] h-2 w-1 rounded bg-haldi" />
          </span>
        </div>
      </div>
    </section>
  );
}
