import { CONFIG } from "../config";
import { reduce } from "../lib/engine";
import { Divider, Reveal } from "../components/ui";
import { Fireworks } from "../components/Effects";

/* सीन ९ : समारोप व फटाके */
export default function Finale() {
  return (
    <section id="s-finale" className="relative flex min-h-[100svh] items-center overflow-hidden py-24">
      <Fireworks />
      <div className="gutter relative w-full text-center">
        <Reveal v="blur"><p className="font-serif text-2xl italic text-gold">॥ आपल्या प्रतीक्षेत ॥</p></Reveal>
        <Reveal v="zoom" d={150}>
          <h2 className="gold-text mt-3 font-display text-[clamp(2.6rem,9vw,6rem)] leading-[1.5]">आपली वाट पाहत आहोत</h2>
        </Reveal>
        <Reveal v="up" d={300}><Divider className="mt-2" /></Reveal>
        <Reveal v="up" d={400} className="mt-8">
          <p className="text-lg text-ivory/70">स्नेहाकांक्षी</p>
          <p className="mt-1 font-serif text-2xl leading-[1.6] sm:text-4xl">{CONFIG.hosts}</p>
          <p className="mt-1 font-serif text-xl text-ivory/85 sm:text-2xl">{CONFIG.title} {CONFIG.name} व {CONFIG.family}</p>
          <p className="mt-6 text-lg text-ivory/80">संपर्क: <span className="select-all font-bold text-haldi">{CONFIG.phoneText}</span></p>
        </Reveal>
        <Reveal v="up" d={500} className="mt-10">
          <button className="btn btn-ghost" onClick={() => window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" })}>
            पुन्हा सुरुवातीला जा
          </button>
        </Reveal>
      </div>
    </section>
  );
}
