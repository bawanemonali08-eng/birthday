import { useState } from "react";
import { CONFIG } from "../config";
import { mr } from "../lib/engine";
import { Heading, Reveal } from "../components/ui";

/* सीन ८ : उपस्थिती कळवा. तयार संदेशासह व्हॉट्सअॅप उघडते */
export default function Rsvp() {
  const [guest, setGuest] = useState("");
  const [count, setCount] = useState(2);
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState(false);
  const [done, setDone] = useState(false);

  const text = `नमस्कार! ${CONFIG.name} यांच्या ${CONFIG.eventTitle.replace("सोहळा", "सोहळ्याचे")} आमंत्रण मिळाले. आम्ही ${mr(count)} जण नक्की येत आहोत.${msg ? "\n" + msg : ""}\n— ${guest}`;
  const wa = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;

  const go = (e) => {
    if (!guest.trim()) {
      e.preventDefault();
      setErr(true);
      document.getElementById("rsvp-name").focus();
    } else {
      setErr(false);
      setDone(true);
    }
  };

  return (
    <section id="s-rsvp" className="relative py-28">
      <div className="gutter mx-auto max-w-2xl">
        <Heading eyebrow="आपल्या प्रतिसादाची प्रतीक्षा">उपस्थिती कळवा</Heading>
        <Reveal v="up" className="glass mt-12 rounded-3xl p-6 sm:p-9">
          <form onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-5">
            <div>
              <label htmlFor="rsvp-name" className="mb-1 block font-bold">आपले नाव</label>
              <input id="rsvp-name" className="field" value={guest} onChange={(e) => { setGuest(e.target.value); setErr(false); }} placeholder="उदा. सुनील कुलकर्णी" autoComplete="name" />
              {err && <p className="mt-1 text-[#ff9aa8]">कृपया आपले नाव लिहा.</p>}
            </div>
            <div>
              <span className="mb-1 block font-bold">किती जण येणार?</span>
              <div className="inline-flex items-center gap-4 rounded-full border border-gold/40 px-2 py-1">
                <button type="button" className="h-10 w-10 rounded-full bg-ivory/10 text-2xl hover:bg-ivory/20" aria-label="कमी करा" onClick={() => setCount((c) => Math.max(1, c - 1))}>−</button>
                <span className="w-10 text-center font-display text-3xl leading-[1.4]" aria-live="polite">{mr(count)}</span>
                <button type="button" className="h-10 w-10 rounded-full bg-ivory/10 text-2xl hover:bg-ivory/20" aria-label="जास्त करा" onClick={() => setCount((c) => Math.min(12, c + 1))}>+</button>
              </div>
            </div>
            <div>
              <label htmlFor="rsvp-msg" className="mb-1 block font-bold">शुभेच्छा संदेश (ऐच्छिक)</label>
              <textarea id="rsvp-msg" className="field" rows="3" value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="वाढदिवसाच्या खूप खूप शुभेच्छा!" />
            </div>
            <a className="btn btn-gold self-start" href={wa} target="_blank" rel="noopener noreferrer" onClick={go}>व्हॉट्सअॅपवर कळवा</a>
            {done && <p className="pop font-serif text-xl text-haldi">धन्यवाद! संदेश तयार आहे. व्हॉट्सअॅपमध्ये ‘पाठवा’ दाबून प्रतिसाद पूर्ण करा.</p>}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
