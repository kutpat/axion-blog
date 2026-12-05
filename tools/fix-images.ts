/**
 * Strips hidden data (location, camera, editing history) from the pictures in
 * every post folder, in place. Run it whenever the picture check asks:
 *
 *   pnpm fix:images
 *
 * Only pictures that carry EXIF data are rewritten. Orientation is applied to
 * the pixels first, so a phone photo stays the right way up.
 */
import { readdirSync, writeFileSync } from "node:fs";
import { join, relative, sep } from "node:path";
import sharp from "sharp";
import { postFolders } from "./check-images.ts";

let fixed = 0;
for (const folder of postFolders()) {
  for (const name of readdirSync(folder)) {
    if (!/\.(png|jpe?g|webp)$/i.test(name)) continue;
    const file = join(folder, name);
    const meta = await sharp(file).metadata();
    if (!meta.exif && !meta.xmp && !meta.iptc) continue;
    let pipeline = sharp(file).rotate();
    if (/\.jpe?g$/i.test(name)) pipeline = pipeline.jpeg({ quality: 90, mozjpeg: true });
    else if (/\.webp$/i.test(name)) pipeline = pipeline.webp({ quality: 90 });
    else pipeline = pipeline.png();
    writeFileSync(file, await pipeline.toBuffer());
    console.log(`Stripped hidden data from ${relative(process.cwd(), file).split(sep).join("/")}`);
    fixed++;
  }
}
console.log(fixed === 0 ? "No picture carried hidden data." : `${fixed} picture(s) cleaned.`);
