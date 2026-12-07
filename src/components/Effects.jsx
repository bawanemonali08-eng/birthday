import { useEffect, useRef, useState } from "react";
import { Engine, bgAt, reduce } from "../lib/engine";
import { Confetti } from "../lib/confetti";

/* ---------- दरवाजे उघडणे ---------- */
export function Gate() {
  const [phase, setPhase] = useState(reduce ? "gone" : "closed");
  useEffect(() => {
    if (reduce) return;
    const a = setTimeout(() => setPhase("open"), 1000);
    const b = setTimeout(() => setPhase("gone"), 3300);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, []);
  if (phase === "gone") return null;
  return (
    <div className={`gate fixed inset-0 z-50 flex ${phase === "open" ? "open" : ""}`} aria-hidden="true">
      <div className="gate-half gate-l" />
      <div className="gate-half gate-r" />
      <div className="gate-center pointer-events-none absolute inset-0 grid place-items-center text-center">
        <div>
          <svg viewBox="0 0 120 120" className="float mx-auto h-24 w-24">
            <circle cx="60" cy="60" r="54" fill="none" stroke="#e9b949" strokeWidth="1.5" />
            <circle cx="60" cy="60" r="44" fill="none" stroke="#e9b949" strokeWidth=".8" strokeDasharray="2 4" />
            <text x="60" y="76" textAnchor="middle" fontSize="48" fill="#f5b60a" fontFamily="Yatra One">श्री</text>
          </svg>
          <p className="mt-5 font-serif text-2xl text-gold sm:text-3xl">॥ श्री गणेशाय नमः ॥</p>
          <p className="mt-2 text-ivory/60">आमंत्रण उघडत आहे…</p>
        </div>
      </div>
    </div>
  );
}

/* ---------- पार्श्वभूमी: स्क्रोलनुसार बदलणारा रंग, तरंगते गोल व प्रगतीची रेषा ---------- */
export function Backdrop() {
  const bar = useRef();
  const bg = useRef();
  useEffect(
    () =>
      Engine.add(document.documentElement, "pin", (p) => {
        bar.current.style.transform = `scaleX(${p})`;
        const c = bgAt(p);
        bg.current.style.background = `radial-gradient(120% 70% at 50% 0%, rgb(${c
          .map((v) => Math.min(255, v + 22))
          .join(",")}) 0%, rgb(${c.join(",")}) 62%)`;
      }),
    []
  );
  return (
    <>
      <div ref={bg} className="fixed inset-0 z-0" style={{ background: "#1a0a14" }} aria-hidden="true" />
      <div className="pointer-events-none fixed inset-0 z-[1] overflow-hidden" aria-hidden="true">
        <div className="blob absolute -left-[10%] top-[8%] h-[55vmax] w-[55vmax] rounded-full bg-kumkum/20 blur-[110px]" />
        <div className="blob absolute -right-[12%] bottom-[0%] h-[50vmax] w-[50vmax] rounded-full bg-peacock/25 blur-[120px]" style={{ animationDelay: "-9s" }} />
        <div className="absolute inset-0 opacity-60" style={{ background: "radial-gradient(circle at 50% 50%, rgba(233,185,73,.16) 0 1.2px, transparent 2px) 0 0/34px 34px" }} />
      </div>
      <div
        ref={bar}
        className="fixed left-0 right-0 z-[45] h-[3px] origin-left"
        aria-hidden="true"
        style={{ top: "env(safe-area-inset-top, 0px)", background: "linear-gradient(90deg,#c01834,#f5b60a,#fff1d6)", transform: "scaleX(0)" }}
      />
    </>
  );
}

/* ---------- झेंडूच्या पाकळ्या ---------- */
export function Petals() {
  const ref = useRef();
  useEffect(() => {
    if (reduce) return;
    const cv = ref.current;
    const ctx = cv.getContext("2d");
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    let w, h, raf, ps = [];
    const cols = ["#f5b60a", "#ff8a1f", "#ffcf4a", "#e8531e"];
    const make = (y) => ({
      x: Math.random() * w, y, s: 4 + Math.random() * 7, vy: 0.35 + Math.random() * 0.8, vx: (Math.random() - 0.5) * 0.3,
      a: Math.random() * 6.28, va: (Math.random() - 0.5) * 0.03, sw: Math.random() * 6.28,
      c: cols[(Math.random() * cols.length) | 0], o: 0.3 + Math.random() * 0.4,
    });
    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      cv.width = w * dpr;
      cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ps = Array.from({ length: w < 640 ? 14 : 26 }, () => make(Math.random() * h));
    };
    resize();
    window.addEventListener("resize", resize);
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of ps) {
        p.y += p.vy; p.sw += 0.012; p.x += p.vx + Math.sin(p.sw) * 0.45; p.a += p.va;
        if (p.y > h + 20) Object.assign(p, make(-20));
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.globalAlpha = p.o; ctx.fillStyle = p.c;
        ctx.beginPath(); ctx.ellipse(0, 0, p.s, p.s * 0.5, 0, 0, 6.283); ctx.fill(); ctx.restore();
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);
  return <canvas ref={ref} className="pointer-events-none fixed inset-0 z-[6] h-full w-full" aria-hidden="true" />;
}

/* ---------- कॉन्फेटी ---------- */
export function ConfettiLayer() {
  const ref = useRef();
  useEffect(() => {
    const cv = ref.current;
    const ctx = cv.getContext("2d");
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    let w, h, parts = [], raf = 0;
    const cols = ["#f5b60a", "#c01834", "#e9b949", "#fff1d6", "#ff8a1f", "#2bb3a3"];
    const resize = () => {
      w = window.innerWidth; h = window.innerHeight;
      cv.width = w * dpr; cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);
    const step = () => {
      ctx.clearRect(0, 0, w, h);
      parts = parts.filter((p) => p.y < h + 30 && p.life > 0);
      for (const p of parts) {
        p.vy += 0.18; p.vx *= 0.992; p.x += p.vx; p.y += p.vy; p.r += p.vr; p.life--;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.globalAlpha = Math.min(1, p.life / 40);
        ctx.fillStyle = p.c; ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); ctx.restore();
      }
      if (parts.length) raf = requestAnimationFrame(step);
      else { raf = 0; ctx.clearRect(0, 0, w, h); }
    };
    Confetti.fire = (x, y, n = 160) => {
      if (reduce) n = 40;
      for (let i = 0; i < n; i++) {
        const a = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.3;
        const v = 6 + Math.random() * 10;
        parts.push({
          x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, s: 6 + Math.random() * 7, r: Math.random() * 6,
          vr: (Math.random() - 0.5) * 0.4, c: cols[(Math.random() * cols.length) | 0], life: 140 + Math.random() * 80,
        });
      }
      if (!raf) raf = requestAnimationFrame(step);
    };
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);
  return <canvas ref={ref} className="pointer-events-none fixed inset-0 z-40 h-full w-full" aria-hidden="true" />;
}

/* ---------- फटाके (शेवटचा सीन) ---------- */
export function Fireworks() {
  const ref = useRef();
  useEffect(() => {
    const cv = ref.current;
    const ctx = cv.getContext("2d");
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    let w, h, raf = 0, parts = [], visible = false, next = 0;
    const cols = ["#f5b60a", "#ff6a3d", "#fff1d6", "#e9b949", "#2bb3a3", "#ff4d6d"];
    const resize = () => {
      const r = cv.getBoundingClientRect();
      w = r.width; h = r.height;
      cv.width = w * dpr; cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);
    const burst = () => {
      const x = w * (0.12 + Math.random() * 0.76), y = h * (0.1 + Math.random() * 0.4);
      const c = cols[(Math.random() * cols.length) | 0], n = 48;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * 6.283, v = 2 + Math.random() * 2.6;
        parts.push({ x, y, px: x, py: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 80 + Math.random() * 30, c });
      }
    };
    const step = (t) => {
      if (!visible) { raf = 0; return; }
      if (t > next) { burst(); next = t + (reduce ? 2600 : 900 + Math.random() * 700); }
      ctx.clearRect(0, 0, w, h);
      parts = parts.filter((p) => p.life > 0);
      for (const p of parts) {
        p.px = p.x; p.py = p.y; p.vy += 0.03; p.vx *= 0.985; p.vy *= 0.985; p.x += p.vx; p.y += p.vy; p.life--;
        ctx.globalAlpha = Math.min(1, p.life / 40); ctx.strokeStyle = p.c; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(p.px, p.py); ctx.lineTo(p.x, p.y); ctx.stroke();
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(step);
    };
    const io = new IntersectionObserver(
      ([e]) => { visible = e.isIntersecting; if (visible && !raf) raf = requestAnimationFrame(step); },
      { threshold: 0.15 }
    );
    io.observe(cv);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);
  return <canvas ref={ref} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true" />;
}
