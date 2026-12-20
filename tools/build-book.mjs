// Copies web/dither.js into index.html, so the brand book runs when opened
// straight from disk (browsers block module imports on file:// pages).
// Run after editing web/dither.js:  node tools/build-book.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const book = `${root}index.html`;
const source = readFileSync(`${root}web/dither.js`, "utf8")
  .replace(/^export /gm, "")
  .trim();

const html = readFileSync(book, "utf8");
const start = html.indexOf("/* dither:start");
const startEnd = html.indexOf("*/", start) + 2;
const end = html.indexOf("/* dither:end */");
if (start < 0 || end < 0) throw new Error("dither markers not found in index.html");

writeFileSync(book, `${html.slice(0, startEnd)}\n${source}\n${html.slice(end)}`);
console.log("index.html: dither code synced");
