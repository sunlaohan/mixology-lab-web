import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, resolve, sep } from "node:path";
import { pipeline } from "node:stream/promises";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { articles } from "../src/journal.mjs";

const { values: { dir, port } } = parseArgs({
  options: {
    dir: { type: "string", default: "dist" },
    port: { type: "string", default: "4187" },
  },
});

const host = "127.0.0.1";
const root = fileURLToPath(new URL("../", import.meta.url));
const webRoot = resolve(root, dir);
const address = `http://${host}:${port}`;
const legacySections = new Map([
  ["/blog", "#journal"],
  ["/download", "#pricing"],
  ["/contact", "#support"],
  ["/legal/terms", "#terms"],
  ["/legal/privacy", "#privacy"],
  ...articles.map(({ slug }) => [`/blog/${slug}`, `#${slug}`]),
]);
const contentTypes = new Map([
  [".css", "text/css; charset=utf-8"],
  [".html", "text/html; charset=utf-8"],
  [".js", "text/javascript; charset=utf-8"],
  [".json", "application/json"],
  [".jpg", "image/jpeg"],
  [".jpeg", "image/jpeg"],
  [".mjs", "text/javascript; charset=utf-8"],
  [".png", "image/png"],
  [".svg", "image/svg+xml"],
  [".webp", "image/webp"],
  [".woff2", "font/woff2"],
  [".woff", "font/woff"],
  [".ttf", "font/ttf"],
]);

async function fileInfo(path) {
  try {
    const info = await stat(path);
    if (info.isFile()) return info;
  } catch (error) {
    if (error.code !== "ENOENT" && error.code !== "ENOTDIR") throw error;
  }
}

async function sendFile(request, response, path, info, status) {
  response.writeHead(status, {
    "Content-Type": contentTypes.get(extname(path)) ?? "application/octet-stream",
    "Content-Length": info.size,
    "Cache-Control": "no-cache",
    "X-Content-Type-Options": "nosniff",
  });

  if (request.method === "HEAD") {
    response.end();
    return;
  }

  await pipeline(createReadStream(path), response);
}

const server = createServer(async (request, response) => {
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { Allow: "GET, HEAD" }).end();
    return;
  }

  let url;
  let pathname;
  try {
    url = new URL(request.url, address);
    pathname = decodeURIComponent(url.pathname);
  } catch {
    response.writeHead(400).end();
    return;
  }

  const requested = resolve(webRoot, `.${pathname}`);
  if (requested !== webRoot && !requested.startsWith(`${webRoot}${sep}`)) {
    response.writeHead(404).end();
    return;
  }

  const english = pathname === "/en" || pathname.startsWith("/en/");
  const legacyPath = (english ? pathname.slice(3) : pathname).replace(/\/+$/, "");
  const section = legacySections.get(legacyPath);
  if (section) {
    const home = english ? "/en" : "/";
    response.writeHead(308, { Location: `${home}${url.search}${section}` }).end();
    return;
  }

  try {
    const asset = await fileInfo(requested);
    if (asset) {
      await sendFile(request, response, requested, asset, 200);
      return;
    }

    const page = resolve(requested, "index.html");
    const pageInfo = await fileInfo(page);
    if (pageInfo) {
      if (pathname !== "/" && pathname.endsWith("/")) {
        response.writeHead(308, { Location: `${url.pathname.replace(/\/+$/, "")}${url.search}` }).end();
        return;
      }
      await sendFile(request, response, page, pageInfo, 200);
      return;
    }

    const notFound = resolve(webRoot, english ? "en/404.html" : "404.html");
    const fallback = extname(pathname) ? undefined : await fileInfo(notFound);
    if (fallback) {
      await sendFile(request, response, notFound, fallback, 404);
      return;
    }
    response.writeHead(404).end();
  } catch (error) {
    if (error.code === "ERR_STREAM_PREMATURE_CLOSE") return;
    console.error(error);
    if (!response.headersSent) response.writeHead(500);
    response.end();
  }
});

server.on("error", (error) => {
  console.error(error.message);
  process.exitCode = 1;
});

server.listen(Number(port), host, () => console.log(`Local: ${address}`));
