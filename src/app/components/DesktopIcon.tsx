export type IconName = "player" | "badge" | "contact" | "doodle" | "camera";

// Each icon is a small drawing made for this site
const drawings = {
  player: (
    <>
      <rect x="4" y="7" width="40" height="34" rx="4" fill="#4F2E62" />
      <rect x="8" y="12" width="32" height="18" fill="#130918" />
      <path d="M20 16 L29 21 L20 26 Z" fill="#E1CCF8" />
      <circle cx="13" cy="35.5" r="3" fill="#E1CCF8" />
      <rect x="19" y="34.5" width="20" height="2" rx="1" fill="#B698E1" />
    </>
  ),
  badge: (
    <>
      <path d="M17 2 L24 13 L31 2" fill="none" stroke="#E1CCF8" strokeWidth="4" />
      <rect x="10" y="13" width="28" height="32" rx="4" fill="#4F2E62" />
      <rect x="14" y="18" width="20" height="23" rx="2" fill="#EDE6F8" />
      <circle cx="24" cy="25" r="4" fill="#6A3683" />
      <path d="M17 36 C17 29 31 29 31 36 Z" fill="#6A3683" />
    </>
  ),
  contact: (
    <>
      <rect x="4" y="11" width="40" height="28" rx="3" fill="#EDE6F8" />
      <path d="M5 13 L24 28 L43 13" fill="none" stroke="#6A3683" strokeWidth="3" />
    </>
  ),
  doodle: (
    <>
      <rect x="5" y="7" width="34" height="34" rx="3" fill="#EDE6F8" />
      <path d="M11 31 C15 19 20 35 25 24" fill="none" stroke="#9B6EAB" strokeWidth="3" strokeLinecap="round" />
      <path d="M26 29 L41 10 L45 13 L30 32 L24 34 Z" fill="#6A3683" />
    </>
  ),
  camera: (
    <>
      <rect x="14" y="7" width="13" height="7" rx="2" fill="#E1CCF8" />
      <rect x="4" y="12" width="40" height="28" rx="4" fill="#B698E1" />
      <circle cx="24" cy="26" r="10" fill="#6A3683" />
      <circle cx="24" cy="26" r="6.5" fill="#130918" />
      <circle cx="21.5" cy="23.5" r="2" fill="#ffffff" />
      <rect x="36" y="16" width="5" height="3" rx="1" fill="#E1CCF8" />
    </>
  ),
};

type DesktopIconProps = {
  id: string;
  label: string;
  icon: IconName;
  onOpen: () => void;
  // The smaller version for the laptop's screen
  isSmall?: boolean;
};

export default function DesktopIcon({ id, label, icon, onOpen, isSmall = false }: DesktopIconProps) {
  return (
    <button
      type="button"
      id={id}
      onClick={onOpen}
      className={`flex flex-col items-center gap-1 rounded hover:bg-ink/30 focus-visible:outline-2 focus-visible:outline-white ${
        isSmall ? "p-1" : "w-20 p-2 md:w-24"
      }`}
    >
      <svg aria-hidden="true" viewBox="0 0 48 48" className={`drop-shadow transition-transform duration-200 motion-safe:hover:-translate-y-1 ${
          isSmall ? "size-10 md:size-[max(2rem,5cqw)]" : "size-12"
        }`}>
        {drawings[icon]}
      </svg>
      <span className={`rounded bg-plum font-semibold whitespace-nowrap text-white ${
          isSmall ? "px-1.5 text-xs" : "px-2 py-0.5 text-sm"
        }`}>{label}</span>
    </button>
  );
}
