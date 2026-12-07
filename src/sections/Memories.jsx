import { useRef } from "react";
import { CONFIG } from "../config";
import { reduce, useScrub } from "../lib/engine";
import { Heading } from "../components/ui";
import SceneArt from "../components/SceneArt";

/* सीन ३ : आठवणींचा प्रवास. उभे स्क्रोल केल्यावर पोलरॉइड कार्ड्स आडवे सरकतात */
export default function Memories() {
  const root = useRef(), track = useRef(), cont = useRef(), bar = useRef();
  useScrub(root, "pin", (p) => {
    const max = Math.max(0, track.current.scrollWidth - cont.current.clientWidth);
    track.current.style.transform = `translate3d(${-p * max}px,0,0)`;
    bar.current.style.transform = `scaleX(${p})`;
    const vw = window.innerWidth;
    track.current.querySelectorAll("[data-card]").forEach((c) => {
      const r = c.getBoundingClientRect();
      const off = (r.left + r.width / 2 - vw / 2) / vw;
      c.style.transform = `rotate(${off * 6}deg) translate3d(0,${Math.abs(off) * 36}px,0)`;
      const px = c.querySelector("[data-px]");
      if (px) px.style.transform = `translate3d(${off * -46}px,0,0) scale(1.25)`;
    });
  });
  return (
    <section id="s-memories" ref={root} className="relative" style={{ height: reduce ? "auto" : "400vh" }}>
      <div ref={cont} className="sticky top-0 flex h-[100svh] flex-col justify-center gap-6 overflow-hidden py-10">
        <div className="gutter"><Heading eyebrow="काळाच्या पावलांवर">आठवणींचा प्रवास</Heading></div>
        <div
          ref={track}
          className="flex gap-6 will-change-transform sm:gap-10"
          style={{ paddingLeft: "max(16px,8vw)", paddingRight: "max(16px,8vw)", width: "max-content" }}
        >
          {CONFIG.memories.map((m, i) => (
            <figure
              key={i}
              data-card
              className="w-[68vw] max-w-[380px] shrink-0 rounded-sm bg-ivory p-3 pb-4 text-ink shadow-[0_24px_50px_rgba(0,0,0,.5)] will-change-transform sm:w-[40vw] lg:w-[26vw]"
            >
              <div className="aspect-[4/5] overflow-hidden bg-wine">
                <div data-px className="h-full w-full will-change-transform">
                  {CONFIG.photos[i] ? <img src={CONFIG.photos[i]} alt={m.c} className="h-full w-full object-cover" /> : <SceneArt k={i} />}
                </div>
              </div>
              <figcaption className="flex items-baseline justify-between px-1 pt-3">
                <span className="font-serif text-xl">{m.c}</span>
                <span className="font-display text-lg text-kumkum">{m.y}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="gutter">
          <div className="mx-auto h-[3px] max-w-xs overflow-hidden rounded bg-ivory/15">
            <div ref={bar} className="h-full origin-left bg-haldi" style={{ transform: "scaleX(0)" }} />
          </div>
          <p className="mt-2 text-center text-sm text-ivory/60">पुढे स्क्रोल करत राहा</p>
        </div>
      </div>
    </section>
  );
}
