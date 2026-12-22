// Three wallpapers drawn with code:
// "liquid" has soft folds with glowing lines, "glitter" has stars and sparkly threads,
// and "swirl" has curls and speckles like printed fabric.

export type WallpaperKind = "liquid" | "glitter" | "swirl";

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

// A curl that winds out from its centre. Numbers are rounded so the server
// and the browser always draw exactly the same line.
function curlPath(x: number, y: number, size: number, turns: number, start: number) {
  const steps = 60;
  let path = "";
  for (let i = 0; i <= steps; i++) {
    const angle = start + (i / steps) * turns * Math.PI * 2;
    const distance = size * (0.08 + 0.92 * (i / steps));
    const px = Math.round(x + Math.cos(angle) * distance);
    const py = Math.round(y + Math.sin(angle) * distance);
    path += `${i === 0 ? "M" : "L"}${px} ${py} `;
  }
  return path;
}

const curls = [
  [130, 150, 100, 2, 0], [370, 90, 70, -1.8, 1], [600, 210, 115, 2.2, 2], [860, 110, 80, 1.8, 4],
  [1080, 210, 110, -2.1, 0], [240, 400, 110, -2.2, 3], [480, 480, 80, 1.8, 5], [780, 420, 120, -2, 1],
  [1040, 500, 85, 1.9, 2], [110, 660, 95, 1.9, 1], [390, 690, 100, -2, 4], [650, 690, 85, 2, 0],
  [920, 700, 100, 2.1, 3], [1150, 720, 70, -1.7, 5],
];

const speckles = Array.from({ length: 160 }, (_, i) => [
  (i * 397 + ((i * i) % 211) * 7) % 1200,
  (i * 241 + ((i * i) % 157) * 11) % 800,
]);

// Soft clouds of color: x, y, width, height, color
const clouds: [number, number, number, number, string][] = [
  [180, 120, 340, 220, "#b698e1"],
  [620, 420, 300, 250, "#4f2e62"],
  [1040, 220, 290, 310, "#6b4fb5"],
  [300, 700, 360, 210, "#5a3f9e"],
  [900, 720, 350, 210, "#9b6eab"],
];

export default function Wallpaper({ kind }: { kind: WallpaperKind }) {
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
        {/* Each cloud fades out from its middle. This looks like blur but is far quicker to draw. */}
        {clouds.map(([, , , , color], index) => (
          <radialGradient key={color} id={`${kind}-cloud-${index}`}>
            <stop offset="0" stopColor={color} />
            <stop offset="0.35" stopColor={color} stopOpacity="0.85" />
            <stop offset="0.6" stopColor={color} stopOpacity="0.42" />
            <stop offset="0.8" stopColor={color} stopOpacity="0.12" />
            <stop offset="1" stopColor={color} stopOpacity="0" />
          </radialGradient>
        ))}
      </defs>

      <rect width="1200" height="800" fill={`url(#${kind}-base)`} />

      {/* Soft clouds of color */}
      <g opacity={isLiquid ? 0.55 : 0.45}>
        {clouds.map(([x, y, width, height, color], index) => (
          <ellipse key={color} cx={x} cy={y} rx={width} ry={height} fill={`url(#${kind}-cloud-${index})`} />
        ))}
      </g>

      {kind === "swirl" && (
        <>
          <g fill="none" stroke="#c9a2e6" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" opacity="0.6">
            {curls.map(([x, y, size, turns, start]) => (
              <path key={`${x}-${y}`} d={curlPath(x, y, size, turns, start)} />
            ))}
          </g>
          <g fill="#f3e6ff" opacity="0.75">
            {speckles.map(([x, y], index) => (
              <circle key={index} cx={x} cy={y} r={index % 5 === 0 ? 2.5 : 1.3} />
            ))}
          </g>
          <g fill="#ecd5ff">
            {curls.filter((_, index) => index % 2 === 0).map(([x, y]) => (
              <path key={`${x}-${y}`} d={starPath(x, y, 24)} />
            ))}
          </g>
        </>
      )}

      {isLiquid && (
        liquidLines.map((line) => (
          <g key={line} fill="none" strokeLinecap="round">
            {/* Wide, faint lines stacked up make the glow */}
            {[48, 40, 33, 26, 20, 14, 9].map((width) => (
              <path key={width} d={line} stroke="#b9b4ff" strokeWidth={width} opacity="0.065" />
            ))}
            <path d={line} stroke="#e9e6ff" strokeWidth="3" opacity="0.75" />
          </g>
        ))
      )}

      {kind === "glitter" && (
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
