import { useEffect, useRef, useState } from "react";
import { CONFIG } from "../config";
import { clamp, reduce, useScrub } from "../lib/engine";
import { Heading, Reveal } from "../components/ui";

/* सीन ७ : स्थळ. मार्ग आखला जातो व पिन खाली पडतो */
export default function Venue() {
  const root = useRef(), route = useRef(), pin = useRef();
  const [copied, setCopied] = useState("");

  useEffect(() => {
    const L = route.current.getTotalLength();
    route.current.style.strokeDasharray = L;
    route.current.style.strokeDashoffset = reduce ? 0 : L;
  }, []);
  useScrub(root, "pass", (p) => {
    const L = route.current.getTotalLength();
    const q = clamp((p - 0.28) / 0.3);
    const dd = clamp((p - 0.52) / 0.12);
    route.current.style.strokeDashoffset = String(L * (1 - q));
    pin.current.style.transform = `translate3d(0,${-70 * (1 - dd)}px,0)`;
    pin.current.style.opacity = String(dd);
  });

  const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONFIG.mapQuery)}`;
  const copy = () => {
    const txt = CONFIG.venueName + ", " + CONFIG.venueAddr;
    const ok = () => { setCopied("पत्ता कॉपी झाला"); setTimeout(() => setCopied(""), 2500); };
    const fail = () => { setCopied("पत्ता वर निवडून कॉपी करा"); setTimeout(() => setCopied(""), 3500); };
    try { navigator.clipboard.writeText(txt).then(ok, fail); } catch (e) { fail(); }
  };

  return (
    <section id="s-venue" ref={root} className="relative py-28">
      <div className="gutter mx-auto max-w-6xl">
        <Heading eyebrow="कार्यस्थळ">आपल्या स्वागतासाठी सज्ज</Heading>
        <div className="mt-14 grid items-center gap-10 md:grid-cols-2">
          <Reveal v="left" className="min-w-0">
            <div className="overflow-hidden rounded-3xl border border-gold/40 shadow-[0_30px_70px_rgba(0,0,0,.5)]" style={{ background: "#0f3a40" }}>
              <svg viewBox="0 0 500 420" className="block h-auto w-full" role="img" aria-label="स्थळाचा सूचक नकाशा">
                <rect width="500" height="420" fill="#0f3a40" />
                <path d="M-10 90 C 120 130 160 40 300 80 S 460 150 520 110" stroke="#2b8c99" strokeWidth="26" fill="none" opacity=".55" />
                <rect x="30" y="250" width="130" height="110" rx="20" fill="#1c6b4f" opacity=".85" />
                {[[200,170],[260,170],[320,190],[380,190],[200,230],[290,300],[350,300],[410,300],[420,230],[100,170],[60,180]].map(([x, y], i) => (
                  <rect key={i} x={x} y={y} width="44" height="34" rx="6" fill="#14505a" />
                ))}
                <g stroke="#fff1d6" strokeOpacity=".28" strokeWidth="10" strokeLinecap="round" fill="none">
                  <path d="M0 220 H500" /><path d="M180 0 V420" /><path d="M0 330 H500" /><path d="M400 120 V420" /><path d="M0 160 C 100 160 140 220 260 220" />
                </g>
                <g fill="#fff1d6" fontFamily="Mukta" fontSize="13" opacity=".8">
                  <text x="196" y="212">गणेश चौक</text><text x="48" y="312">उद्यान</text><text x="300" y="352">बाजारपेठ</text><text x="40" y="104" fill="#9ee6f0">नदी</text>
                </g>
                <path ref={route} d="M70 390 C 150 370 150 280 230 262 S 330 240 342 170" stroke="#f5b60a" strokeWidth="5" strokeLinecap="round" fill="none" />
                <circle cx="70" cy="390" r="8" fill="#fff1d6" stroke="#f5b60a" strokeWidth="3" />
                <text x="84" y="394" fill="#fff1d6" fontFamily="Mukta" fontSize="13" fontWeight="700">आपण इथे</text>
                <g transform="translate(342 170)">
                  <circle className="pulse" r="16" fill="#f5b60a" opacity=".6" />
                  <circle className="pulse" r="16" fill="#f5b60a" opacity=".6" style={{ animationDelay: "1.2s" }} />
                  <g ref={pin}>
                    <path d="M0 0 C -26 -26 -26 -52 0 -52 C 26 -52 26 -26 0 0Z" fill="#c01834" stroke="#fff1d6" strokeWidth="2.5" />
                    <circle cx="0" cy="-34" r="9" fill="#fff1d6" />
                  </g>
                </g>
              </svg>
              <p className="py-2 text-center text-sm text-ivory/60">नकाशा सूचक आहे. अचूक मार्गासाठी Google Maps वापरा.</p>
            </div>
          </Reveal>

          <Reveal v="right" d={150} className="glass min-w-0 rounded-3xl p-6 sm:p-8">
            <p className="font-serif text-xl italic text-gold">कार्यालय</p>
            <h3 className="mt-1 font-display text-4xl leading-[1.5] sm:text-5xl">{CONFIG.venueName}</h3>
            <p className="mt-3 select-all text-xl text-ivory/85">{CONFIG.venueAddr}</p>
            <ul className="mt-4 flex flex-col gap-1 text-ivory/70">
              <li>वाहनतळाची सोय उपलब्ध आहे</li>
              <li>कृपया वेळेवर उपस्थित राहावे</li>
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              <a className="btn btn-gold" href={maps} target="_blank" rel="noopener noreferrer">Google Maps वर मार्ग पहा</a>
              <button className="btn btn-ghost" onClick={copy}>पत्ता कॉपी करा</button>
            </div>
            <p className="mt-3 h-6 text-haldi" role="status">{copied}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
