import { useEffect, useState } from "react";
import { CONFIG } from "../config";
import { goTo, mr } from "../lib/engine";

export const SECTIONS = [
  ["s-hero", "आरंभ"], ["s-bless", "आशीर्वाद"], ["s-memories", "आठवणी"], ["s-cake", "केक"], ["s-date", "तारीख"],
  ["s-program", "कार्यक्रम"], ["s-venue", "स्थळ"], ["s-rsvp", "उपस्थिती"], ["s-finale", "समारोप"],
];

/* डावीकडे/उजवीकडे दिशादर्शक ठिपके (मोठ्या स्क्रीनवर) */
export function SideNav() {
  const [active, setActive] = useState("s-hero");
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-50% 0px -50% 0px" }
    );
    SECTIONS.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  return (
    <nav
      aria-label="विभाग"
      className="fixed top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-3 lg:flex"
      style={{ right: "max(16px, env(safe-area-inset-right, 0px))" }}
    >
      {SECTIONS.map(([id, label]) => (
        <button
          key={id}
          title={label}
          aria-label={label}
          onClick={() => goTo(id)}
          className={`h-3 w-3 rounded-full border border-gold transition-all duration-300 ${
            active === id ? "scale-150 bg-haldi shadow-[0_0_12px_#f5b60a]" : "bg-transparent hover:bg-gold/50"
          }`}
        />
      ))}
    </nav>
  );
}

/* वर तरंगणारी काचेची पट्टी (हिरो नंतर दिसते) */
export function TopBar() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > window.innerHeight * 0.8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header
      className={`gutter fixed left-0 right-0 z-[44] flex justify-center transition-all duration-700 ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-24 opacity-0"
      }`}
      style={{ top: "calc(env(safe-area-inset-top, 0px) + 12px)" }}
    >
      <div className="glass flex max-w-full items-center gap-2 rounded-full py-2 pl-5 pr-2 sm:gap-4">
        <span className="whitespace-nowrap font-display text-lg leading-[1.5] text-gold">
          {CONFIG.name} · {mr(CONFIG.age)}
        </span>
        <nav className="hidden gap-1 text-[.95rem] sm:flex" aria-label="जलद दुवे">
          {[["s-date", "तारीख"], ["s-program", "कार्यक्रम"], ["s-venue", "स्थळ"]].map(([id, l]) => (
            <button key={id} onClick={() => goTo(id)} className="rounded-full px-3 py-1 text-ivory/80 transition hover:bg-ivory/10 hover:text-ivory">
              {l}
            </button>
          ))}
        </nav>
        <button onClick={() => goTo("s-rsvp")} className="btn btn-gold !px-4 !py-1.5 !text-base">
          उपस्थिती
        </button>
      </div>
    </header>
  );
}
