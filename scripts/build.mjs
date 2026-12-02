import { cp, mkdir, readdir, rm } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const output = path.join(root, "dist");
const pages = (await readdir(root, { withFileTypes: true }))
  .filter((entry) => entry.isFile() && entry.name.endsWith(".html"))
  .map((entry) => entry.name);

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });

for (const page of pages) {
  await cp(path.join(root, page), path.join(output, page));
}

await cp(path.join(root, "assets"), path.join(output, "assets"), { recursive: true });

const articleDirectory = path.join(root, "resources");
await cp(articleDirectory, path.join(output, "resources"), { recursive: true });

for (const file of ["robots.txt", "sitemap.xml", "_headers", "_redirects"]) {
  await cp(path.join(root, file), path.join(output, file));
}

console.log(`Prepared ${pages.length} site pages and assets for Netlify.`);
