import { useMemo } from "react";

/* आंब्याच्या पानांचे व झेंडूचे तोरण */
export function Toran() {
  const leaves = useMemo(
    () =>
      Array.from({ length: 25 }, (_, i) => {
        const x = 24 + i * (1152 / 24);
        const t = (x - 600) / 600;
        return { x, y: 10 + 34 * (1 - t * t), i };
      }),
    []
  );
  return (
    <svg viewBox="0 0 1200 130" className="-ml-[45%] h-auto w-[190%] sm:ml-0 sm:w-full" aria-hidden="true">
      <path d={`M0 10 ${leaves.map((l) => `L${l.x} ${l.y}`).join(" ")} L1200 10`} stroke="#e9b949" strokeWidth="2" fill="none" />
      {leaves.map((l) => (
        <g key={l.i} transform={`translate(${l.x} ${l.y})`}>
          <g className="swing" style={{ animationDelay: `${-l.i * 0.23}s` }}>
            {l.i % 3 === 1 ? (
              <g>
                <circle cx="0" cy="13" r="9" fill="#f5b60a" />
                <circle cx="0" cy="13" r="4" fill="#e8531e" />
                <circle cx="0" cy="32" r="7" fill="#ff8a1f" />
                <circle cx="0" cy="32" r="3" fill="#f5b60a" />
              </g>
            ) : (
              <g>
                <path d="M0 0 C 11 14 11 36 0 58 C -11 36 -11 14 0 0Z" fill="#1f7a4a" />
                <path d="M0 4 V54" stroke="#7fd19b" strokeWidth="1" opacity=".7" />
              </g>
            )}
          </g>
        </g>
      ))}
    </svg>
  );
}

/* रांगोळीसारखे मंडल */
export function Mandala() {
  return (
    <svg viewBox="-200 -200 400 400" className="h-full w-full" fill="none" stroke="#e9b949" strokeWidth=".7" aria-hidden="true">
      {[192, 178, 130, 70, 34].map((r) => (
        <circle key={r} r={r} strokeDasharray={r === 178 ? "2 5" : undefined} />
      ))}
      {Array.from({ length: 24 }, (_, i) => (
        <path key={"a" + i} d="M0 -176 C 20 -150 20 -118 0 -92 C -20 -118 -20 -150 0 -176Z" transform={`rotate(${i * 15})`} />
      ))}
      {Array.from({ length: 12 }, (_, i) => (
        <path key={"b" + i} d="M0 -128 C 14 -108 14 -88 0 -70 C -14 -88 -14 -108 0 -128Z" transform={`rotate(${i * 30 + 15})`} stroke="#f5b60a" />
      ))}
      {Array.from({ length: 8 }, (_, i) => (
        <path key={"c" + i} d="M0 -68 C 9 -54 9 -42 0 -34 C -9 -42 -9 -54 0 -68Z" transform={`rotate(${i * 45})`} />
      ))}
    </svg>
  );
}
