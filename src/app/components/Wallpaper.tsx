// Two wallpapers drawn with code:
// "liquid" has soft folds with glowing lines, "glitter" has stars and sparkly threads.

const stars = [
  [90, 90, 16], [255, 215, 9], [420, 70, 12], [610, 160, 8], [800, 60, 15],
  [1010, 130, 10], [1130, 260, 17], [60, 390, 11], [180, 600, 15], [350, 730, 9],
  [560, 690, 13], [760, 740, 8], [930, 610, 12], [1110, 520, 9], [1050, 720, 16],
];

// A four-pointed star centred on x, y
function starPath(x: number, y: number, size: number) {
  const s = size / 6;
  return `M${x} ${y - size} L${x + s} ${y - s} L${x + size} ${y} L${x + s} ${y + s} L${x} ${y + size} L${x - s} ${y + s} L${x - size} ${y} L${x - s} ${y - s} Z`;
}

const glitterLines = [
  "M-20 180 C 180 260, 260 60, 330 -20",
  "M-20 330 C 220 420, 210 700, 160 820",
  "M860 -20 C 840 240, 980 520, 930 820",
  "M1000 -20 C 990 300, 1130 560, 1220 640",
  "M430 820 C 470 560, 680 540, 720 820",
];

const liquidLines = [
  "M-20 210 C 140 260, 220 150, 330 230 S 260 400, 120 470 S 40 640, 210 700 S 420 620, 470 520",
  "M470 520 C 520 420, 400 330, 500 250 S 700 300, 690 430 S 820 620, 960 540 S 1080 380, 1220 400",
  "M700 -20 C 660 90, 780 150, 860 210 S 1020 260, 1060 -20",
  "M640 820 C 720 700, 880 740, 1000 690 S 1140 720, 1220 640",
];

export default function Wallpaper({ kind }: { kind: "liquid" | "glitter" }) {
  const isLiquid = kind === "liquid";

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 800"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 size-full"
    >
      <defs>
        <linearGradient id={`${kind}-base`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={isLiquid ? "#8d7cb8" : "#7a3f93"} />
          <stop offset="0.5" stopColor={isLiquid ? "#75609f" : "#6a3683"} />
          <stop offset="1" stopColor={isLiquid ? "#5f4790" : "#3d2358"} />
        </linearGradient>
        <filter id={`${kind}-blur`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation={isLiquid ? 45 : 60} />
        </filter>
        <filter id={`${kind}-glow`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
      </defs>

      <rect width="1200" height="800" fill={`url(#${kind}-base)`} />

      {/* Soft clouds of color */}
      <g filter={`url(#${kind}-blur)`} opacity={isLiquid ? 0.55 : 0.45}>
        <ellipse cx="180" cy="120" rx="240" ry="120" fill="#b698e1" />
        <ellipse cx="620" cy="420" rx="200" ry="150" fill="#4f2e62" />
        <ellipse cx="1040" cy="220" rx="190" ry="210" fill="#6b4fb5" />
        <ellipse cx="300" cy="700" rx="260" ry="110" fill="#5a3f9e" />
        <ellipse cx="900" cy="720" rx="250" ry="110" fill="#9b6eab" />
      </g>

      {isLiquid ? (
        liquidLines.map((line) => (
          <g key={line} fill="none" strokeLinecap="round">
            <path d={line} stroke="#b9b4ff" strokeWidth="16" opacity="0.55" filter="url(#liquid-glow)" />
            <path d={line} stroke="#e9e6ff" strokeWidth="3" opacity="0.75" />
          </g>
        ))
      ) : (
        <>
          <g fill="none" stroke="#efe6ff" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="0.5 5" opacity="0.7">
            {glitterLines.map((line) => (
              <path key={line} d={line} />
            ))}
          </g>
          <g fill="#ffffff">
            {stars.map(([x, y, size]) => (
              <path key={`${x}-${y}`} d={starPath(x, y, size)} />
            ))}
          </g>
        </>
      )}
    </svg>
  );
}
