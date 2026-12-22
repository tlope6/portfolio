// Each key is [its name, what's printed on it, how wide it is]. A normal key is 1 wide.
type Key = [name: string, label: string, width: number];

const plain = (letters: string): Key[] => [...letters].map((letter) => [letter, letter, 1]);

const rows: Key[][] = [
  [
    ["escape", "esc", 1.5],
    ...Array.from({ length: 12 }, (_, index): Key => [`f${index + 1}`, `f${index + 1}`, 1]),
    ["power", "", 1],
  ],
  [...plain("`1234567890-="), ["backspace", "delete", 1.5]],
  [["tab", "tab", 1.5], ...plain("qwertyuiop[]\\")],
  [["capslock", "caps", 1.75], ...plain("asdfghjkl;'"), ["enter", "enter", 1.75]],
  [["shift", "shift", 2.25], ...plain("zxcvbnm,./"), ["shift-right", "shift", 2.25]],
  [
    ["fn", "fn", 1], ["control", "ctrl", 1], ["alt", "opt", 1], ["meta", "cmd", 1.25],
    [" ", "", 5],
    ["meta-right", "cmd", 1.25], ["alt-right", "opt", 1],
    ["arrowleft", "◂", 1], ["arrowdown", "▾", 1], ["arrowright", "▸", 1],
  ],
];

type KeyboardProps = {
  // The names of the keys that are down right now
  pressed: string[];
  // Runs when a visitor clicks one of the drawn keys
  onTap: (name: string) => void;
};

export default function Keyboard({ pressed, onTap }: KeyboardProps) {
  return (
    <div className="flex h-full flex-col gap-[0.5cqw] rounded-[1cqw] bg-ink p-[0.6cqw] shadow-[inset_0_0.3cqw_0.8cqw_#000]">
      {rows.map((row, index) => (
        // The top row of small keys is half as tall
        <div key={index} className={`flex gap-[0.5cqw] ${index === 0 ? "flex-1" : "flex-2"}`}>
          {row.map(([name, label, width]) => {
            // Keys light up at once, then fade back when they are let go
            const isDown = pressed.includes(name);
            return (
              <span
                key={name}
                onPointerDown={() => onTap(name)}
                // Keeps the cursor in the note while its keys are being clicked
                onMouseDown={(event) => event.preventDefault()}
                style={{ flex: `${width} 1 0` }}
                className={`flex min-w-0 select-none items-center md:cursor-pointer justify-center rounded-[0.5cqw] leading-none uppercase transition ${
                  label.length > 1 ? "text-[0.95cqw]" : "text-[1.7cqw]"
                } ${
                  isDown
                    ? "translate-y-[0.25cqw] bg-white duration-0 text-violet shadow-[0_0_2cqw_#e1ccf8]"
                    : "bg-plum bg-linear-to-b duration-200 from-[#6d4a85] to-plum text-mist shadow-[0_0.35cqw_0_#2c1739]"
                }`}
              >
                {label}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
}
