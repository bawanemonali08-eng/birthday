import { useEffect, useMemo, useRef, useState } from "react";
import { CONFIG } from "../config";
import { mr, useScrub } from "../lib/engine";
import { Heading, Reveal } from "../components/ui";

function useCountdown(iso) {
  const target = useMemo(() => new Date(iso).getTime(), [iso]);
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const diff = Math.max(0, target - now);
  return {
    done: target - now <= 0,
    d: Math.floor(diff / 864e5),
    h: Math.floor(diff / 36e5) % 24,
    m: Math.floor(diff / 6e4) % 60,
    s: Math.floor(diff / 1e3) % 60,
  };
}

function Tile({ v, label }) {
  const s = mr(String(v).padStart(2, "0"));
  return (
    <div className="rounded-2xl border border-gold/30 bg-night/40 px-2 py-4 text-center">
      <div className="overflow-hidden font-display text-4xl leading-[1.3] text-haldi sm:text-5xl">
        <span key={s} className="tick">{s}</span>
      </div>
      <div className="text-sm text-ivory/70 sm:text-lg">{label}</div>
    </div>
  );
}

/* सीन ५ : तारीख, वेळ, ठिकाण व उलटगणती (bento मांडणी) */
export default function DateScene() {
  const root = useRef(), card = useRef();
  const cd = useCountdown(CONFIG.dateISO);
  const d = CONFIG.display;
  useScrub(root, "pass", (p) => {
    card.current.style.transform = `translate3d(0,${(0.5 - p) * 50}px,0) rotate(${(0.5 - p) * -4}deg)`;
  });
  const gcal =
    `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(CONFIG.name + " यांचा " + CONFIG.eventTitle)}` +
    `&dates=${CONFIG.calendarDates}&location=${encodeURIComponent(CONFIG.venueName + ", " + CONFIG.venueAddr)}`;

  return (
    <section id="s-date" ref={root} className="relative py-28">
      <div className="gutter mx-auto max-w-5xl">
        <Heading eyebrow="शुभ तारीख" sub="ही तारीख आपल्या दिनदर्शिकेत आत्ताच नोंदवून ठेवा.">सोहळ्याचा दिवस</Heading>

        <div className="mt-12 grid gap-4 md:grid-cols-5">
          {/* तारीख कार्ड */}
          <Reveal v="flip" className="md:col-span-2 md:row-span-2">
            <div ref={card} className="h-full will-change-transform">
              <div className="flex h-full flex-col overflow-hidden rounded-3xl bg-ivory text-ink shadow-[0_30px_70px_rgba(0,0,0,.55)]">
                <div className="relative bg-kumkum py-4 text-center text-ivory">
                  <span className="absolute -top-2 left-8 h-7 w-4 rounded-full bg-night" />
                  <span className="absolute -top-2 right-8 h-7 w-4 rounded-full bg-night" />
                  <p className="font-display text-2xl leading-[1.5] sm:text-3xl">{d.month} {d.year}</p>
                </div>
                <div className="flex flex-1 flex-col items-center justify-center px-4 py-6 text-center">
                  <p className="font-display text-[8.5rem] leading-[1.2] text-kumkum">{d.day}</p>
                  <p className="-mt-3 font-serif text-3xl">{d.weekday}</p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* उलटगणती */}
          <Reveal v="up" d={150} className="glass rounded-3xl p-5 sm:p-6 md:col-span-3">
            <p className="mb-4 font-serif text-xl text-gold sm:text-2xl">{cd.done ? "आजचा दिवस आपलाच आहे!" : "सोहळ्याला आता फक्त…"}</p>
            <div className="grid grid-cols-4 gap-2 sm:gap-3">
              <Tile v={cd.d} label="दिवस" /><Tile v={cd.h} label="तास" /><Tile v={cd.m} label="मिनिटे" /><Tile v={cd.s} label="सेकंद" />
            </div>
          </Reveal>

          {/* वेळ व ठिकाण */}
          <Reveal v="up" d={250} className="grid gap-4 sm:grid-cols-2 md:col-span-3">
            <div className="glass rounded-3xl p-5 sm:p-6">
              <p className="font-serif italic text-gold">वेळ</p>
              <p className="mt-1 font-display text-3xl leading-[1.5]">{d.time}</p>
              <a className="btn btn-ghost mt-4 !px-4 !py-2 !text-base" href={gcal} target="_blank" rel="noopener noreferrer">
                Google कॅलेंडरमध्ये जोडा
              </a>
            </div>
            <div className="glass rounded-3xl p-5 sm:p-6">
              <p className="font-serif italic text-gold">ठिकाण</p>
              <p className="mt-1 font-display text-3xl leading-[1.5]">{CONFIG.venueName}</p>
              <p className="mt-1 text-ivory/70">{CONFIG.venueAddr}</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
