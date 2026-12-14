import { cp, mkdir, rename, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { pages, render } from "../src/render.mjs";

const source = fileURLToPath(new URL("../public/", import.meta.url));
const output = fileURLToPath(new URL("../dist", import.meta.url));
const staging = `${output}-${process.pid}`;

try {
  await cp(source, staging, { recursive: true });
  for (const { language, route, path } of pages) {
    const file = route === "/404"
      ? join(staging, dirname(path), "404.html")
      : join(staging, path, "index.html");
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, render(language, route), "utf8");
  }
  await rm(output, { recursive: true, force: true });
  await rename(staging, output);
} finally {
  await rm(staging, { recursive: true, force: true });
}

console.log(`Built ${pages.length} Chinese and English pages in dist/`);
