import { useEffect, useRef } from "react";
import { reduce } from "../lib/engine";

/* स्क्रोल केल्यावर घटक उमलतो (IntersectionObserver) */
export function Reveal({ as: Tag = "div", v = "up", d = 0, className = "", children, ...rest }) {
  const ref = useRef();
  useEffect(() => {
    const el = ref.current;
    if (reduce || !("IntersectionObserver" in window)) {
      el.classList.add("in");
      return;
    }
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={`rv rv-${v} ${className}`} style={{ "--d": d + "ms" }} {...rest}>
      {children}
    </Tag>
  );
}

export function Divider({ className = "" }) {
  return (
    <svg viewBox="0 0 240 20" className={`mx-auto h-auto w-48 ${className}`} aria-hidden="true">
      <path d="M0 10H92M148 10H240" stroke="#e9b949" strokeWidth="1" opacity=".7" />
      <path d="M120 2 L128 10 L120 18 L112 10Z" fill="#f5b60a" />
      <circle cx="100" cy="10" r="2.5" fill="#e9b949" />
      <circle cx="140" cy="10" r="2.5" fill="#e9b949" />
    </svg>
  );
}

export function Heading({ eyebrow, children, sub }) {
  return (
    <div className="text-center">
      <Reveal v="blur">
        <p className="font-serif text-xl italic text-gold sm:text-2xl">{eyebrow}</p>
      </Reveal>
      <Reveal v="up" d={120}>
        <h2 className="mt-2 font-display text-4xl leading-[1.45] text-ivory sm:text-6xl">{children}</h2>
      </Reveal>
      <Reveal v="zoom" d={240}>
        <Divider className="mt-3" />
      </Reveal>
      {sub && (
        <Reveal v="up" d={320}>
          <p className="mx-auto mt-4 max-w-xl text-lg text-ivory/75">{sub}</p>
        </Reveal>
      )}
    </div>
  );
}
