import { useEffect } from "react";

export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const mr = (n) => String(n).replace(/\d/g, (d) => "०१२३४५६७८९"[d]);
export const reduce =
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Smooth scroll engine: एकाच rAF लूपमध्ये lerp केलेली प्रगती (0..1).
   mode: "pass" = विभाग स्क्रीनमधून जाताना, "pin" = sticky विभागात, "out" = वर निघून जाताना */
export const Engine = (() => {
  const items = new Set();
  let started = false;
  const loop = () => {
    const vh = window.innerHeight;
    items.forEach((it) => {
      const r = it.el.getBoundingClientRect();
      let t;
      if (it.mode === "pin") t = clamp(-r.top / Math.max(1, r.height - vh));
      else if (it.mode === "out") t = clamp(-r.top / Math.max(1, r.height));
      else t = clamp((vh - r.top) / (vh + r.height));
      if (it.cur == null) it.cur = t;
      else {
        it.cur = reduce ? t : it.cur + (t - it.cur) * 0.1;
        if (Math.abs(t - it.cur) < 0.0004) it.cur = t;
      }
      if (it.cur !== it.last) {
        it.last = it.cur;
        it.fn(it.cur);
      }
    });
    requestAnimationFrame(loop);
  };
  return {
    add(el, mode, fn) {
      const it = { el, mode, fn, cur: null, last: -1 };
      items.add(it);
      if (!started) {
        started = true;
        requestAnimationFrame(loop);
      }
      return () => items.delete(it);
    },
  };
})();

export function useScrub(ref, mode, fn) {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => Engine.add(ref.current, mode, fn), []);
}

const BG_STOPS = [
  [26, 10, 20], [40, 12, 30], [22, 12, 34], [48, 14, 28],
  [30, 10, 22], [14, 34, 40], [44, 12, 30], [20, 8, 16],
];
export function bgAt(p) {
  const x = p * (BG_STOPS.length - 1);
  const i = Math.min(BG_STOPS.length - 2, Math.floor(x));
  const f = x - i;
  return BG_STOPS[i].map((v, k) => Math.round(v + (BG_STOPS[i + 1][k] - v) * f));
}

export const goTo = (id) =>
  document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
