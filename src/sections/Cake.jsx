import { useEffect, useRef, useState } from "react";
import { CONFIG } from "../config";
import { Confetti } from "../lib/confetti";
import { Heading, Reveal } from "../components/ui";

const scallop = (x, y, w, n) => {
  const s = w / n;
  return `M${x} ${y} q ${s / 2} ${s * 0.62} ${s} 0` + ` t ${s} 0`.repeat(n - 1) + ` V${y - 14} H${x}Z`;
};

/* सीन ४ : केक व मेणबत्त्या (सरप्राईज) */
export default function Cake() {
  const [lit, setLit] = useState(false);
  const [blown, setBlown] = useState(0);
  const box = useRef(), svg = useRef();

  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setTimeout(() => setLit(true), 700);
          io.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    io.observe(box.current);
    return () => io.disconnect();
  }, []);

  const act = () => {
    if (!lit) return setLit(true);
    setLit(false);
    setBlown((n) => n + 1);
    const r = svg.current.getBoundingClientRect();
    Confetti.fire(r.left + r.width / 2, r.top + r.height * 0.3);
    setTimeout(() => Confetti.fire(r.left + r.width * 0.2, r.top + r.height * 0.4, 90), 250);
    setTimeout(() => Confetti.fire(r.left + r.width * 0.8, r.top + r.height * 0.4, 90), 450);
  };

  return (
    <section id="s-cake" className="relative flex min-h-[100svh] items-center py-24">
      <div ref={box} className="gutter w-full text-center">
        <Heading eyebrow="एक छोटीशी जादू">केक आणि मेणबत्त्या</Heading>
        <Reveal v="zoom" d={200} className="relative mt-8">
          <div
            className="pointer-events-none absolute left-1/2 top-[22%] aspect-square w-[80%] -translate-x-1/2 rounded-full transition-opacity duration-1000"
            style={{ opacity: lit ? 1 : 0, background: "radial-gradient(circle, rgba(255,190,70,.38), transparent 62%)" }}
          />
          <svg ref={svg} viewBox="0 0 360 400" className="relative mx-auto h-auto w-full max-w-[420px]" role="img" aria-label="मेणबत्त्या असलेला केक">
            <defs>
              <linearGradient id="fl" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#ff7a1a" /><stop offset=".6" stopColor="#ffc33d" /><stop offset="1" stopColor="#fff6c9" /></linearGradient>
              <radialGradient id="gl"><stop offset="0" stopColor="#ffd36b" stopOpacity=".85" /><stop offset="1" stopColor="#ffd36b" stopOpacity="0" /></radialGradient>
              <linearGradient id="cd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff1d6" /><stop offset=".5" stopColor="#ffe08a" /><stop offset="1" stopColor="#f0c060" /></linearGradient>
            </defs>
            <ellipse cx="180" cy="372" rx="168" ry="18" fill="#e9b949" />
            <ellipse cx="180" cy="366" rx="152" ry="14" fill="#fff1d6" />
            <rect x="50" y="270" width="260" height="98" rx="14" fill="#c01834" />
            <path d={scallop(50, 284, 260, 6)} fill="#fff1d6" />
            {Array.from({ length: 10 }, (_, i) => <circle key={i} cx={72 + i * 24} cy="332" r="4.5" fill="#e9b949" />)}
            <rect x="85" y="190" width="190" height="90" rx="12" fill="#f5b60a" />
            <path d={scallop(85, 204, 190, 6)} fill="#fff1d6" />
            {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${108 + i * 29} 246 l6 -8 l6 8 l-6 8Z`} fill="#c01834" />)}
            <rect x="120" y="130" width="120" height="66" rx="10" fill="#0e6b6f" />
            <path d={scallop(120, 142, 120, 6)} fill="#fff1d6" />
            {[150, 190].map((x, i) => (
              <g key={x}>
                <rect x={x} y="82" width="22" height="52" rx="5" fill="url(#cd)" />
                <text x={x + 11} y="118" textAnchor="middle" fontSize="26" fill="#c01834" fontFamily="Yatra One">{i === 0 ? "२" : "५"}</text>
                <g transform={`translate(${x + 11} 82)`}>
                  <circle cx="0" cy="-16" r="32" fill="url(#gl)" opacity={lit ? 1 : 0} style={{ transition: "opacity .6s" }} />
                  <g className={`flame ${lit ? "on" : ""}`}>
                    <g className="fl"><path d="M0 0 C 9 -8 8 -20 0 -34 C -8 -20 -9 -8 0 0Z" fill="url(#fl)" /></g>
                  </g>
                </g>
              </g>
            ))}
            {blown > 0 && (
              <g key={blown} fill="none" stroke="#fff1d6" strokeWidth="2.5" strokeLinecap="round">
                {[161, 201].map((x, i) => (
                  <path key={x} className="smoke" d={`M${x} 76 c -8 -10 8 -18 0 -30 c -6 -9 6 -14 2 -24`} style={{ animationDelay: `${i * 0.15}s` }} />
                ))}
              </g>
            )}
          </svg>
        </Reveal>
        <div className="mt-8 min-h-[7rem]">
          {blown > 0 && !lit ? (
            <p key={blown} className="pop gold-text font-display text-3xl leading-[1.5] sm:text-5xl">
              वाढदिवसाच्या हार्दिक शुभेच्छा, {CONFIG.name}!
            </p>
          ) : (
            <p className="font-serif text-xl text-ivory/85 sm:text-2xl">
              {lit ? "मनात एक इच्छा धरा आणि फुंकर मारा!" : "मंद प्रकाशात… मेणबत्त्या पेटण्याची वाट पाहा"}
            </p>
          )}
          <button onClick={act} className="btn btn-gold mt-5" disabled={!lit && blown === 0}>
            {lit ? "फुंकर मारा" : blown > 0 ? "पुन्हा पेटवा" : "…"}
          </button>
        </div>
      </div>
    </section>
  );
}
