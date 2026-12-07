import { useRef } from "react";
import { CONFIG } from "../config";
import { clamp, reduce, useScrub } from "../lib/engine";
import { Heading } from "../components/ui";

/* सीन ६ : कार्यक्रम पत्रिका. स्क्रोल करताना रेषा भरत जाते व कार्यक्रम उजळतात */
export default function Programme() {
  const root = useRef(), line = useRef();
  useScrub(root, "pass", (p) => {
    const q = clamp((p - 0.22) / 0.52);
    line.current.style.transform = `scaleY(${q})`;
    const items = root.current.querySelectorAll(".pg-item");
    const n = items.length;
    items.forEach((el, i) => el.classList.toggle("on", q > (i + 0.2) / n));
  });
  return (
    <section id="s-program" ref={root} className="relative py-28">
      <div className="gutter mx-auto max-w-2xl">
        <Heading eyebrow="संध्याकाळचा क्रम">कार्यक्रम पत्रिका</Heading>
        <div className="relative mt-14 pl-12 sm:pl-16">
          <div className="absolute bottom-2 left-[15px] top-2 w-[2px] bg-ivory/15 sm:left-[19px]" />
          <div
            ref={line}
            className="absolute bottom-2 left-[15px] top-2 w-[2px] origin-top sm:left-[19px]"
            style={{ background: "linear-gradient(180deg,#f5b60a,#e9b949)", transform: "scaleY(0)" }}
          />
          <ol className="flex flex-col gap-6">
            {CONFIG.schedule.map((s, i) => (
              <li key={i} className={`pg-item relative ${reduce ? "on" : ""}`}>
                <span className="pg-node absolute -left-12 top-5 grid h-[32px] w-[32px] place-items-center rounded-full border-2 border-gold bg-night sm:-left-16 sm:h-[40px] sm:w-[40px]">
                  <span className="h-2 w-2 rounded-full bg-gold" />
                </span>
                <div className="glass rounded-2xl p-4 sm:p-5">
                  <p className="font-display text-2xl leading-[1.5] text-haldi">{s.t}</p>
                  <h3 className="font-serif text-2xl leading-[1.5] sm:text-3xl">{s.h}</h3>
                  <p className="text-ivory/70">{s.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
