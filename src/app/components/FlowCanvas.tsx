"use client";

import { useEffect, useRef } from "react";

// A "shader" is a tiny program the graphics chip runs for every dot of the picture.
// This one bends soft noise with more noise, which is what makes it look like liquid.
const shader = `
precision highp float;
uniform vec2 size;
uniform float time;
uniform vec2 pointer;
uniform float mode; // 0 liquid, 1 glitter

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
             mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float cloud(vec2 p) {
  return noise(p) * 0.6 + noise(p * 2.03 + 7.1) * 0.28 + noise(p * 4.1 + 3.7) * 0.12;
}
// Bright where the noise crosses its middle, which draws thin glowing threads
float thread(float n, float width) {
  return width / (abs(n - 0.5) + width);
}

void main() {
  vec2 uv = gl_FragCoord.xy / size.y;
  vec2 still = uv; // before the mouse bends it
  float t = time * 0.06;

  // The liquid leans gently away from the mouse
  vec2 away = uv - pointer;
  uv += away * 0.10 * exp(-dot(away, away) * 7.0);

  vec2 p = uv * 1.7;
  vec2 bend = vec2(cloud(p + vec2(t, -t * 0.7)), cloud(p + vec2(5.2 - t * 0.8, 1.3 + t)));
  vec2 bend2 = vec2(cloud(p + bend * 2.1 + vec2(1.7, 9.2) + t * 0.9), cloud(p + bend * 2.1 + vec2(8.3, 2.8) - t));
  float n = cloud(p + bend2 * 2.0);

  vec3 color;
  if (mode < 0.5) {
    color = mix(vec3(0.30, 0.20, 0.47), vec3(0.55, 0.47, 0.75), smoothstep(0.25, 0.75, n));
    color = mix(color, vec3(0.36, 0.30, 0.68), smoothstep(0.4, 0.8, bend.x) * 0.5);
    float glow = thread(noise(p * 0.9 + bend2 * 1.9), 0.012) + 0.45 * thread(noise(p * 1.5 + bend * 2.6 + 4.0), 0.007);
    color += vec3(0.62, 0.62, 1.0) * glow * 0.62;
  } else {
    color = mix(vec3(0.21, 0.10, 0.32), vec3(0.52, 0.26, 0.60), smoothstep(0.25, 0.78, n));
    color = mix(color, vec3(0.30, 0.22, 0.55), smoothstep(0.45, 0.8, bend.y) * 0.6);
    // Soft folds, like satin
    color += vec3(0.75, 0.5, 0.9) * thread(noise(p * 0.8 + bend2 * 1.6), 0.03) * 0.16;

    // Glitter dust: one possible speck per little square, each blinking at its own time
    vec2 grid = uv * 150.0;
    vec2 cell = floor(grid);
    float pick = hash(cell);
    // Each speck sits somewhere different in its square and has its own size, so no grid shows
    vec2 place = 0.28 + 0.44 * vec2(hash(cell + 3.1), hash(cell + 8.7));
    float speck = smoothstep(0.16 + 0.2 * hash(cell + 5.5), 0.02, length(fract(grid) - place));
    float blink = 0.35 + 0.65 * pow(0.5 + 0.5 * sin(time * (0.8 + pick * 2.0) + pick * 60.0), 3.0);
    // The dust gathers along drifting threads
    float line = smoothstep(0.35, 0.9, thread(noise(p * 0.7 + bend * 1.3 + 2.0), 0.02))
               + smoothstep(0.35, 0.9, thread(noise(p * 0.7 + bend * 1.3 + 9.0), 0.016));
    float amount = step(0.985, pick) * 0.8 + line * step(0.55, pick) * 0.9;
    color += vec3(1.0, 0.9, 1.0) * speck * blink * amount;
  }
  if (mode > 0.5) {
    // A slowly turning wire globe, peeking in from the bottom right corner
    vec2 g = (still - vec2(size.x / size.y - 0.08, 0.16)) / 0.40;
    float d = dot(g, g);
    if (d < 1.0) {
      float z = sqrt(1.0 - d);
      // Tip it toward us, so the top shows
      vec3 s = vec3(g.x, g.y * 0.88 - z * -0.47, z * 0.88 - g.y * 0.47);
      float gap = 0.2618; // 15 degrees
      float across = atan(s.x, s.z) + time * 0.1;
      float up = asin(clamp(s.y, -1.0, 1.0));
      vec2 k = vec2(across, up) / gap;
      vec2 away = (0.5 - abs(fract(k) - 0.5)) * gap * vec2(cos(up), 1.0) * max(z, 0.12);
      float wire = max(smoothstep(0.011, 0.003, away.x), smoothstep(0.011, 0.003, away.y));
      wire = max(wire, smoothstep(0.03, 0.0, 1.0 - d));
      color = mix(color, vec3(0.80, 0.50, 1.0), wire * 0.6);
    }
  }
  gl_FragColor = vec4(color, 1.0);
}`;

const modes = { liquid: 0, glitter: 1 };

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const part = gl.createShader(type);
  if (!part) return null;
  gl.shaderSource(part, source);
  gl.compileShader(part);
  return part;
}

// Moving liquid, drawn over the still wallpaper. If a browser can't run it, the still one shows.
export default function FlowCanvas({ kind }: { kind: keyof typeof modes }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const gl = canvas?.getContext("webgl", { alpha: false, antialias: false, powerPreference: "low-power" });
    if (!canvas || !gl) return;

    const program = gl.createProgram();
    const corner = compile(gl, gl.VERTEX_SHADER, "attribute vec2 spot; void main() { gl_Position = vec4(spot, 0.0, 1.0); }");
    const paint = compile(gl, gl.FRAGMENT_SHADER, shader);
    if (!program || !corner || !paint) return;
    gl.attachShader(program, corner);
    gl.attachShader(program, paint);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    // One big triangle that covers the whole picture
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const spot = gl.getAttribLocation(program, "spot");
    gl.enableVertexAttribArray(spot);
    gl.vertexAttribPointer(spot, 2, gl.FLOAT, false, 0, 0);

    const sizeSetting = gl.getUniformLocation(program, "size");
    const timeSetting = gl.getUniformLocation(program, "time");
    const pointerSetting = gl.getUniformLocation(program, "pointer");
    gl.uniform1f(gl.getUniformLocation(program, "mode"), modes[kind]);

    const lessMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mouse = { x: -9, y: -9 };
    const eased = { x: -9, y: -9 };
    let frame = 0;
    let last = 0;

    function draw(now: number) {
      if (!canvas || !gl) return;
      eased.x += (mouse.x - eased.x) * 0.08;
      eased.y += (mouse.y - eased.y) * 0.08;
      gl.uniform2f(sizeSetting, canvas.width, canvas.height);
      // Every wallpaper shares the same clock, so they match when one fades into another
      gl.uniform1f(timeSetting, lessMotion.matches ? 20 : 20 + now / 1000);
      gl.uniform2f(pointerSetting, eased.x, eased.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      canvas.style.opacity = "1";
    }

    function resize() {
      if (!canvas || !gl) return;
      // Liquid is soft, so a smaller picture stretched to fit looks the same and saves battery
      const scale = Math.min(1, (kind === "liquid" ? 800 : 1300) / Math.max(1, canvas.offsetWidth));
      canvas.width = Math.max(1, Math.round(canvas.offsetWidth * scale));
      canvas.height = Math.max(1, Math.round(canvas.offsetHeight * scale));
      gl.viewport(0, 0, canvas.width, canvas.height);
      draw(performance.now());
    }

    function loop(now: number) {
      frame = requestAnimationFrame(loop);
      // 30 pictures a second is plenty for something this slow
      if (now - last < 31) return;
      last = now;
      draw(now);
    }

    function follow(event: PointerEvent) {
      if (!canvas || event.pointerType !== "mouse") return;
      const box = canvas.getBoundingClientRect();
      const first = mouse.x === -9;
      mouse.x = (event.clientX - box.left) / box.height;
      mouse.y = (box.bottom - event.clientY) / box.height;
      if (first) Object.assign(eased, mouse);
    }

    function start() {
      cancelAnimationFrame(frame);
      if (lessMotion.matches) draw(0);
      else frame = requestAnimationFrame(loop);
    }

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    window.addEventListener("pointermove", follow, { passive: true });
    lessMotion.addEventListener("change", start);
    start();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("pointermove", follow);
      lessMotion.removeEventListener("change", start);
      gl.deleteBuffer(buffer);
      gl.deleteShader(corner);
      gl.deleteShader(paint);
      gl.deleteProgram(program);
    };
  }, [kind]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 size-full opacity-0 transition-opacity duration-700"
    />
  );
}
