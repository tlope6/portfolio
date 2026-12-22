import FlowCanvas from "./FlowCanvas";

// Three wallpapers drawn with code:
// "liquid" has soft folds with glowing lines, "glitter" has sparkles and a wire globe,
// and "stars" is like star fabric, in three layers that drift at different speeds.

export type WallpaperKind = "liquid" | "glitter" | "stars";

const stars = [
  [90, 90, 16], [255, 215, 9], [420, 70, 12], [610, 160, 8], [800, 60, 15],
  [1010, 130, 10], [1130, 260, 17], [60, 390, 11], [180, 600, 15], [350, 730, 9],
  [560, 690, 13], [760, 740, 8], [930, 610, 12], [1110, 520, 9], [1050, 720, 16],
];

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

// Soft clouds of color: x, y, width, height, color
const clouds: [number, number, number, number, string][] = [
  [180, 120, 340, 220, "#b698e1"],
  [620, 420, 300, 250, "#4f2e62"],
  [1040, 220, 290, 310, "#6b4fb5"],
  [300, 700, 360, 210, "#5a3f9e"],
  [900, 720, 350, 210, "#9b6eab"],
];

// Each layer's picture and how long it takes to slide by one tile. Closer stars move faster.
const starLayers = [
  ["stars-dark", "140s"],
  ["stars-mid", "100s"],
  ["stars-light", "70s"],
];

export default function Wallpaper({ kind }: { kind: WallpaperKind }) {
  const isLiquid = kind === "liquid";

  if (kind === "stars") {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden bg-linear-to-br from-[#8465b3] to-[#6f4a9c]">
        {starLayers.map(([name, duration]) => (
          <div
            key={name}
            style={{ backgroundImage: `url(/pixels/${name}.svg)`, animationDuration: duration }}
            className="absolute -top-80 -left-80 right-0 bottom-0 bg-size-[320px] motion-safe:animate-drift"
          />
        ))}
      </div>
    );
  }

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* A still picture first, so there's always something to see */}
      <svg
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 size-full"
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
            <g fill="none" stroke="#efe6ff" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="0.5 5" opacity="0.7">
              {glitterLines.map((line) => (
                <path key={line} d={line} />
              ))}
            </g>
        )}
      </svg>

      {/* Then the moving liquid on top */}
      <FlowCanvas kind={kind} />

      {/* Pixel sparkles that twinkle one after another. Whole multiples of 17 keep the pixels square. */}
      {!isLiquid &&
        stars.map(([x, y, size], index) => (
          <span
            key={`${x}-${y}`}
            style={{
              left: `${x / 12}%`,
              top: `${y / 8}%`,
              width: size > 13 ? 51 : size > 9 ? 34 : 17,
              animationDelay: `${-index * 0.7}s`,
            }}
            className="absolute aspect-square -translate-1/2 bg-[url(/pixels/sparkle.png)] bg-size-[100%] [image-rendering:pixelated] motion-safe:animate-twinkle"
          />
        ))}
    </div>
  );
}
