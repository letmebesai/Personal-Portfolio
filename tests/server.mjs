import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import path from "node:path";
const root = path.resolve("out");
createServer(async (req, res) => {
  try {
    let p = new URL(req.url, "http://localhost").pathname.replace(
      /^\/Personal-Portfolio/,
      "",
    );
    const file = path.join(root, p.endsWith("/") ? p + "index.html" : p);
    if (!file.startsWith(root + path.sep)) throw Error();
    const data = await readFile(file);
    res.setHeader(
      "Content-Type",
      {
        ".js": "application/javascript",
        ".css": "text/css",
        ".html": "text/html",
        ".webp": "image/webp",
        ".woff2": "font/woff2",
        ".txt": "text/plain",
      }[path.extname(file)] || "application/octet-stream",
    );
    res.end(data);
  } catch {
    res.writeHead(404).end();
  }
}).listen(4012, "127.0.0.1");
