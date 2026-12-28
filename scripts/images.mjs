import { mkdir, readdir, readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import sharp from "sharp";

/** Writes the image sizes that the exported pages ask for, see `src/lib/image-loader.ts`. */
const files = await readdir("out", { recursive: true });
const wanted = new Set();
for (const file of files.filter((name) => name.endsWith(".html"))) {
  const html = await readFile(join("out", file), "utf8");
  for (const [address] of html.matchAll(/\/_img\/[\w./-]+?\.\d+\.webp/g)) wanted.add(address);
}

await Promise.all(
  [...wanted].map(async (address) => {
    const [, source, width] = /^\/_img(\/.+)\.(\d+)\.webp$/.exec(address);
    const target = join("out", address);
    await mkdir(dirname(target), { recursive: true });
    await sharp(join("public", source))
      .resize({ width: Number(width), withoutEnlargement: true })
      .webp({ quality: 75 })
      .toFile(target);
  }),
);
console.log(`${wanted.size} image sizes written`);
