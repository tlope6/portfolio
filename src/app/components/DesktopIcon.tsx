import Image from "next/image";

// Each name matches a 32 by 32 pixel picture in public/icons
export type IconName = "player" | "badge" | "contact" | "doodle" | "camera" | "facts" | "music";

type DesktopIconProps = {
  id: string;
  label: string;
  icon: IconName;
  onOpen: () => void;
};

export default function DesktopIcon({ id, label, icon, onOpen }: DesktopIconProps) {
  return (
    <button type="button" id={id} onClick={onOpen} className="group flex w-20 flex-col items-center gap-1 p-1 outline-none">
      {/* Shown at exactly twice its size, so every pixel stays a crisp square */}
      <Image
        src={`/icons/${icon}.png`}
        alt=""
        width={64}
        height={64}
        draggable={false}
        className="size-16 drop-shadow-[2px_2px_0_rgb(19_9_24/0.35)] [image-rendering:pixelated] group-hover:brightness-110 group-active:translate-px"
      />
      {/* The label gets a dotted box when it's picked, like old desktops */}
      <span className="border border-dotted border-transparent bg-plum px-1.5 text-sm font-semibold whitespace-nowrap text-white group-hover:border-white group-hover:bg-violet group-focus-visible:border-white group-focus-visible:bg-violet group-focus-visible:outline-2 group-focus-visible:outline-white">
        {label}
      </span>
    </button>
  );
}
