import { useMemo, useRef } from "react";
import { CONFIG } from "../config";
import { clamp, reduce, useScrub } from "../lib/engine";

/* सीन २ : आशीर्वाद, स्क्रोलनुसार शब्द-शब्द उजळतो */
export default function Blessing() {
  const root = useRef(), text = useRef(), diya = useRef();
  const words = useMemo(() => CONFIG.blessing.split(" "), []);
  useScrub(root, "pin", (p) => {
    const ws = text.current.querySelectorAll("[data-w]");
    const n = ws.length;
    ws.forEach((el, i) => {
      const t = clamp((p / 0.88) * n - i, 0, 2.5) / 2.5;
      el.style.opacity = String(0.14 + 0.86 * t);
      el.style.transform = `translate3d(0,${(1 - t) * 10}px,0)`;
      el.style.color = t > 0.98 && i > n - 8 ? "#f5b60a" : "";
    });
    diya.current.style.opacity = String(0.3 + clamp(p * 2) * 0.7);
    diya.current.style.transform = `scale(${0.85 + clamp(p * 2) * 0.25})`;
  });
  return (
    <section id="s-bless" ref={root} className="relative" style={{ height: reduce ? "auto" : "260vh" }}>
      <div className="gutter sticky top-0 flex min-h-[100svh] flex-col items-center justify-center py-16 text-center">
        <div ref={diya} className="mb-8" style={{ transformOrigin: "50% 100%" }}>
          <svg viewBox="0 0 120 100" className="mx-auto h-20 w-24" aria-hidden="true">
            <defs>
              <radialGradient id="dg"><stop offset="0" stopColor="#ffd36b" stopOpacity=".9" /><stop offset="1" stopColor="#ffd36b" stopOpacity="0" /></radialGradient>
              <linearGradient id="df" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#ff7a1a" /><stop offset=".6" stopColor="#ffc33d" /><stop offset="1" stopColor="#fff6c9" /></linearGradient>
            </defs>
            <circle cx="60" cy="38" r="38" fill="url(#dg)" />
            <g style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "flick .18s ease-in-out infinite alternate" }}>
              <path d="M60 62 C 71 52 70 38 60 18 C 50 38 49 52 60 62Z" fill="url(#df)" />
            </g>
            <path d="M14 64 Q60 112 106 64 Z" fill="#c01834" stroke="#e9b949" strokeWidth="2" />
            <path d="M14 64 H106" stroke="#e9b949" strokeWidth="2" />
          </svg>
        </div>
        <p className="mb-6 font-serif text-xl italic text-gold sm:text-2xl">आशीर्वाद व विनंती</p>
        <p ref={text} className="max-w-3xl font-serif text-[clamp(1.55rem,4.6vw,3rem)] leading-[1.65]">
          {words.map((w, i) => (
            <span key={i} data-w className="mr-[.28em] inline-block" style={{ opacity: reduce ? 1 : 0.14, willChange: "opacity,transform" }}>
              {w}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
