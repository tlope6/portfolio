// Run with: npm run photos
// Takes every picture in photo-originals, saves a small web copy in public/photos,
// and adds any new ones to src/app/content/photos.ts for you to caption.
// The copies leave out hidden details, such as where a photo was taken.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import sharp from "sharp";

const from = "photo-originals";
const to = "public/photos";
mkdirSync(from, { recursive: true });
mkdirSync(to, { recursive: true });

// Everything in public goes online, so full-size pictures saved there by mistake are moved out
for (const file of readdirSync(to)) {
  if (/\.webp$/i.test(file) || file.startsWith(".")) continue;
  if (existsSync(path.join(from, file))) {
    console.log(`${file} is in both folders. Delete the one in ${to}, because it can include your location.`);
    continue;
  }
  renameSync(path.join(to, file), path.join(from, file));
  console.log(`Moved ${file} to ${from}`);
}

const listFile = "src/app/content/photos.ts";
const before = readFileSync(listFile, "utf8");
let listed = before;
const files = readdirSync(from).filter((file) => /\.(jpe?g|png|webp|heic|heif|avif|tiff?)$/i.test(file));
const made = new Map();
const missing = [];

for (const file of files) {
  // "My Trip 1.HEIC" becomes "my-trip-1"
  const name = path.parse(file).name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "photo";
  if (made.has(name)) {
    console.log(`Skipped ${file}: it has the same name as ${made.get(name)}. Rename one of them.`);
    continue;
  }

  let source = path.join(from, file);
  let temporary;
  try {
    // iPhone photos need the Mac's own converter first
    if (/\.hei[cf]$/i.test(file)) {
      temporary = path.join(tmpdir(), `portfolio-${process.pid}-${name}.jpg`);
      execFileSync("sips", ["-s", "format", "jpeg", source, "--out", temporary], { stdio: "ignore" });
      source = temporary;
    }
    // rotate() turns sideways phone photos the right way up
    const result = await sharp(source)
      .rotate()
      .resize(1600, 1600, { fit: "inside", withoutEnlargement: true })
      .webp({ quality: 82 })
      .toFile(path.join(to, `${name}.webp`));
    made.set(name, file);
    console.log(`Made ${to}/${name}.webp (${Math.round(result.size / 1024)} KB)`);
    // If the list names the full-size file, point it at the web copy instead
    listed = listed.replaceAll(`/photos/${file}`, `/photos/${name}.webp`);
    if (!listed.includes(`/photos/${name}.webp`)) missing.push(name);
  } catch (error) {
    console.log(`Couldn't convert ${file}: ${error.message}`);
  } finally {
    if (temporary) rmSync(temporary, { force: true });
  }
}

if (files.length === 0) console.log(`No pictures yet. Put some in the ${from} folder.`);
if (missing.length > 0) {
  const lines = missing.map(
    (name) => `  { src: "/photos/${name}.webp", alt: "Describe the photo", caption: "Write a caption" },\n`,
  );
  // Add the new lines just before the end of the photos list, after a comma if one was forgotten
  const end = listed.lastIndexOf("];");
  let start = listed.slice(0, end).trimEnd();
  if (start.endsWith("}")) start += ",";
  listed = `${start}\n${lines.join("")}${listed.slice(end)}`;
  console.log(`\nAdded ${missing.length} to ${listFile}. Open it and write each photo's alt and caption.`);
}

if (listed !== before) writeFileSync(listFile, listed);
