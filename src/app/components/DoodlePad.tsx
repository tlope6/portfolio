"use client";

import { useEffect, useRef, useState } from "react";
import type { PointerEvent } from "react";

// The drawing's real size in pixels. On screen it stretches to fit the window.
const WIDTH = 640;
const HEIGHT = 400;

const colors = [
  { name: "Ink", value: "#130918" },
  { name: "Plum", value: "#4F2E62" },
  { name: "Violet", value: "#6A3683" },
  { name: "Orchid", value: "#9B6EAB" },
  { name: "Lilac", value: "#B698E1" },
  { name: "Pink", value: "#D94FA3" },
];

const sizes = [
  { name: "Thin", value: 3 },
  { name: "Medium", value: 8 },
  { name: "Thick", value: 18 },
];

export default function DoodlePad() {
  // Refs hold things React doesn't need to redraw the page for
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const lastPoint = useRef<{ x: number; y: number } | null>(null);

  const [tool, setTool] = useState<"pencil" | "eraser">("pencil");
  const [color, setColor] = useState(colors[2].value);
  const [size, setSize] = useState(sizes[1].value);

  function clearCanvas() {
    const context = canvasRef.current?.getContext("2d");
    if (!context) return;
    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, WIDTH, HEIGHT);
  }

  // Start with a white page when the window opens
  useEffect(clearCanvas, []);

  // Turn a spot on the screen into a spot on the drawing
  function getPoint(event: PointerEvent<HTMLCanvasElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    return {
      x: ((event.clientX - box.left) / box.width) * WIDTH,
      y: ((event.clientY - box.top) / box.height) * HEIGHT,
    };
  }

  function drawTo(point: { x: number; y: number }) {
    const context = canvasRef.current?.getContext("2d");
    const from = lastPoint.current;
    if (!context || !from) return;
    context.strokeStyle = tool === "eraser" ? "#ffffff" : color;
    context.lineWidth = tool === "eraser" ? size * 2 : size;
    context.lineCap = "round";
    context.beginPath();
    context.moveTo(from.x, from.y);
    context.lineTo(point.x, point.y);
    context.stroke();
    lastPoint.current = point;
  }

  function startDrawing(event: PointerEvent<HTMLCanvasElement>) {
    if (event.button !== 0) return;
    // Keep drawing even if the pointer slips outside the page
    event.currentTarget.setPointerCapture(event.pointerId);
    const point = getPoint(event);
    lastPoint.current = point;
    drawTo(point);
  }

  function stopDrawing() {
    lastPoint.current = null;
  }

  function addStar() {
    const context = canvasRef.current?.getContext("2d");
    if (!context) return;
    const radius = 14 + Math.random() * 22;
    const x = radius + Math.random() * (WIDTH - radius * 2);
    const y = radius + Math.random() * (HEIGHT - radius * 2);
    context.strokeStyle = color;
    context.lineWidth = 3;
    context.lineJoin = "round";
    context.beginPath();
    for (let i = 0; i < 10; i++) {
      const distance = i % 2 === 0 ? radius : radius * 0.45;
      const angle = (Math.PI / 5) * i - Math.PI / 2;
      context.lineTo(x + Math.cos(angle) * distance, y + Math.sin(angle) * distance);
    }
    context.closePath();
    context.stroke();
  }

  function savePicture() {
    canvasRef.current?.toBlob((picture) => {
      if (!picture) return;
      const address = URL.createObjectURL(picture);
      const link = document.createElement("a");
      link.href = address;
      link.download = "my-doodle.png";
      link.click();
      URL.revokeObjectURL(address);
    });
  }

  const button = "rounded border-2 border-plum px-3 py-1";
  const pressed = "bg-violet text-white";
  const notPressed = "bg-paper text-ink";

  return (
    <div className="bg-mist p-3">
      <div className="mb-3 flex flex-wrap gap-2">
        <button
          type="button"
          aria-pressed={tool === "pencil"}
          onClick={() => setTool("pencil")}
          className={`${button} ${tool === "pencil" ? pressed : notPressed}`}
        >
          Pencil
        </button>
        <button
          type="button"
          aria-pressed={tool === "eraser"}
          onClick={() => setTool("eraser")}
          className={`${button} ${tool === "eraser" ? pressed : notPressed}`}
        >
          Eraser
        </button>
        <button type="button" onClick={addStar} className={`${button} ${notPressed}`}>
          Add a star
        </button>
      </div>

      <canvas
        ref={canvasRef}
        width={WIDTH}
        height={HEIGHT}
        role="img"
        aria-label="Your doodle"
        onPointerDown={startDrawing}
        onPointerMove={(event) => drawTo(getPoint(event))}
        onPointerUp={stopDrawing}
        onPointerCancel={stopDrawing}
        className="block w-full cursor-crosshair touch-none border-2 border-plum bg-white"
      />

      <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-3">
        <div role="group" aria-label="Color" className="flex gap-1">
          {colors.map((item) => (
            <button
              key={item.name}
              type="button"
              aria-label={item.name}
              aria-pressed={color === item.value}
              onClick={() => {
                setColor(item.value);
                setTool("pencil");
              }}
              style={{ backgroundColor: item.value }}
              className={`size-8 rounded border-2 ${
                color === item.value ? "border-white outline-2 outline-ink" : "border-plum"
              }`}
            />
          ))}
        </div>

        <div role="group" aria-label="Line size" className="flex gap-1">
          {sizes.map((item) => (
            <button
              key={item.name}
              type="button"
              aria-label={item.name}
              aria-pressed={size === item.value}
              onClick={() => setSize(item.value)}
              className={`flex size-8 items-center justify-center rounded border-2 border-plum ${
                size === item.value ? pressed : notPressed
              }`}
            >
              <span
                aria-hidden="true"
                className="rounded-full bg-current"
                style={{ width: item.value, height: item.value }}
              />
            </button>
          ))}
        </div>

        <div className="flex gap-2">
          <button type="button" onClick={clearCanvas} className={`${button} ${notPressed}`}>
            Clear
          </button>
          <button type="button" onClick={savePicture} className={`${button} ${pressed} font-bold`}>
            Save picture
          </button>
        </div>
      </div>
    </div>
  );
}
