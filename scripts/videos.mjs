// Run with: npm run videos
// Takes every video in video-originals, saves a small web copy in public/videos,
// and adds it to its project in src/app/content/projects.ts.
// Name each video after its project's slug, such as emotion.mov or sketchspeak.mov.
import { execFileSync } from "node:child_process";
import { mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";

const from = "video-originals";
const to = "public/videos";
const listFile = "src/app/content/projects.ts";
mkdirSync(from, { recursive: true });
mkdirSync(to, { recursive: true });

const before = readFileSync(listFile, "utf8");
let listed = before;
const files = readdirSync(from).filter((file) => /\.(mov|mp4|m4v)$/i.test(file));
if (files.length === 0) console.log(`No videos yet. Put some in the ${from} folder.`);

for (const file of files) {
  const slug = path.parse(file).name.trim().toLowerCase();
  const slugLine = `    slug: "${slug}",\n`;
  if (!listed.includes(slugLine)) {
    console.log(`Skipped ${file}: no project has the slug "${slug}". Rename the video to match one in ${listFile}.`);
    continue;
  }

  const output = path.join(to, `${slug}.mp4`);
  try {
    console.log(`Shrinking ${file}. This can take a minute...`);
    // avconvert comes with every Mac. It also leaves out private details, such as location.
    execFileSync("avconvert", ["-s", path.join(from, file), "-o", output, "-p", "Preset1280x720", "--replace"], { stdio: "pipe" });
  } catch (error) {
    console.log(`Couldn't convert ${file}: ${error.stderr?.toString().trim() || error.message}`);
    continue;
  }
  const size = statSync(output).size / 1024 / 1024;
  console.log(`Made ${output} (${size.toFixed(1)} MB)`);
  if (size > 50) console.log("  That's big for a website. Try trimming it to under two minutes.");

  const videoLine = `    video: "/videos/${slug}.mp4",\n`;
  if (!listed.includes(videoLine)) {
    listed = listed.replace(slugLine, slugLine + videoLine);
    console.log(`  Added it to ${slug} in ${listFile}.`);
  }
}

if (listed !== before) writeFileSync(listFile, listed);
