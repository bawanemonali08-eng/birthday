/* फोटो उपलब्ध नसल्यास दिसणारी ५ चित्रे (CONFIG.photos मध्ये फोटो दिल्यास ती वापरली जात नाहीत) */
export default function SceneArt({ k }) {
  const common = { viewBox: "0 0 400 500", preserveAspectRatio: "xMidYMid slice", className: "block h-full w-full", "aria-hidden": true };
  if (k === 0)
    return (
      <svg {...common}>
        <defs><linearGradient id="sc0" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd9a0" /><stop offset="1" stopColor="#ff9d6c" /></linearGradient></defs>
        <rect width="400" height="500" fill="url(#sc0)" />
        <circle cx="290" cy="170" r="54" fill="#fff3c4" />
        <path d="M0 380 Q100 300 200 360 T400 330 V500 H0Z" fill="#c4572f" />
        <path d="M0 430 Q120 370 240 420 T400 400 V500 H0Z" fill="#8f3a2a" />
        <g transform="translate(110 150) rotate(-14)"><path d="M0 -50 L32 0 L0 62 L-32 0Z" fill="#c01834" /><path d="M0 -50 V62 M-32 0 H32" stroke="#ffe7a8" strokeWidth="2" /></g>
        <path d="M104 210 C 130 270 90 300 128 370" stroke="#fff1d6" strokeWidth="2" fill="none" />
      </svg>
    );
  if (k === 1)
    return (
      <svg {...common}>
        <defs><linearGradient id="sc1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fd3e8" /><stop offset="1" stopColor="#fff1d6" /></linearGradient></defs>
        <rect width="400" height="500" fill="url(#sc1)" />
        <rect y="400" width="400" height="100" fill="#3f8f55" />
        <rect x="90" y="270" width="220" height="140" fill="#e9b949" />
        <path d="M70 270 L200 200 L330 270Z" fill="#c01834" />
        <rect x="175" y="330" width="50" height="80" fill="#6a2a1a" />
        {[115, 255].map((x) => <rect key={x} x={x} y="300" width="34" height="40" fill="#8fd3e8" stroke="#6a2a1a" strokeWidth="3" />)}
        <path d="M200 200 V140" stroke="#6a2a1a" strokeWidth="4" />
        <path d="M200 140 L248 156 L200 172Z" fill="#f5b60a" />
        <rect x="330" y="340" width="12" height="70" fill="#6a2a1a" />
        <circle cx="336" cy="320" r="38" fill="#2f7a46" />
      </svg>
    );
  if (k === 2)
    return (
      <svg {...common}>
        <defs><linearGradient id="sc2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5a1a4a" /><stop offset=".6" stopColor="#ff7a4a" /><stop offset="1" stopColor="#ffc15a" /></linearGradient></defs>
        <rect width="400" height="500" fill="url(#sc2)" />
        <path d="M0 60 Q200 130 400 60" stroke="#fff1d6" strokeWidth="2" fill="none" />
        {[40, 100, 160, 220, 280, 340].map((x) => <circle key={x} cx={x + 6} cy={60 + Math.sin((x / 400) * Math.PI) * 52 + 10} r="6" fill="#fff3c4" />)}
        {[["#0e6b6f", 70], ["#c01834", 150], ["#f5b60a", 230], ["#fff1d6", 310]].map(([c, x], i) => (
          <g key={i}>
            <circle cx={x} cy={300 + (i % 2) * 14} r="28" fill="#f2c9a0" />
            <rect x={x - 38} y={330 + (i % 2) * 14} width="76" height="170" rx="34" fill={c} />
          </g>
        ))}
      </svg>
    );
  if (k === 3)
    return (
      <svg {...common}>
        <defs><linearGradient id="sc3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#12122e" /><stop offset="1" stopColor="#6a2a6e" /></linearGradient></defs>
        <rect width="400" height="500" fill="url(#sc3)" />
        {Array.from({ length: 28 }, (_, i) => <circle key={i} cx={(i * 97) % 400} cy={(i * 53) % 220} r={i % 4 === 0 ? 2 : 1.2} fill="#fff1d6" />)}
        <circle cx="300" cy="120" r="34" fill="#fff3c4" />
        <path d="M0 340 L90 220 L170 320 L250 200 L340 330 L400 270 V500 H0Z" fill="#2a1a4a" />
        <path d="M170 500 L196 330 L204 330 L330 500Z" fill="#3a2a2a" />
        <path d="M200 350 V370 M202 400 V425 M206 460 V490" stroke="#f5b60a" strokeWidth="4" />
      </svg>
    );
  return (
    <svg {...common}>
      <rect width="400" height="500" fill="#2a0d3a" />
      <path d="M200 0 L40 500 H360Z" fill="rgba(255,230,160,.22)" />
      <ellipse cx="200" cy="470" rx="170" ry="26" fill="#c01834" />
      <text x="200" y="330" textAnchor="middle" fontSize="190" fill="#f5b60a" fontFamily="Yatra One">२५</text>
      {Array.from({ length: 22 }, (_, i) => (
        <rect key={i} x={((i * 71) % 390) + 4} y={((i * 37) % 260) + 10} width="9" height="5"
          fill={["#f5b60a", "#c01834", "#2bb3a3", "#fff1d6"][i % 4]}
          transform={`rotate(${i * 37} ${(i * 71) % 390} ${(i * 37) % 260})`} />
      ))}
    </svg>
  );
}
