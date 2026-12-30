import { readFileSync as read, writeFileSync } from "node:fs";
import { build } from "esbuild";
import postcss from "postcss";
import tailwind from "@tailwindcss/postcss";
const inline = (file, mime) =>
  "data:" + mime + ";base64," + read("public/" + file).toString("base64");
const css = (
  await postcss([tailwind({ optimize: true })]).process(
    read("app/style.css", "utf8"),
    { from: "app/style.css" },
  )
).css.replace(
  /url\(['"]?[^)]*?(manrope(?:-ext)?\.woff2)['"]?\)/g,
  (_, font) => "url(" + inline(font, "font/woff2") + ")",
);
if (!css.includes("data:font") || !css.includes(".grid-cols-5"))
  throw Error("Missing fonts or Tailwind utilities");
const app = await build({
  stdin: {
    contents:
      'import {createRoot} from "react-dom/client";import Demo from "./app/page";createRoot(document.getElementById("app")).render(<Demo/>)',
    loader: "tsx",
    resolveDir: process.cwd(),
  },
  bundle: true,
  write: false,
  minify: true,
  platform: "browser",
  jsx: "automatic",
  target: "es2022",
  legalComments: "inline",
  define: { "process.env.NODE_ENV": '"production"' },
});
let js = app.outputFiles[0].text;
for (const [name, mime] of [
  ["film.mp4", "video/mp4"],
  ["en.vtt", "text/vtt"],
  ["tr.vtt", "text/vtt"],
]) {
  if (!js.includes("./" + name)) throw Error("Missing media " + name);
  js = js.replaceAll("./" + name, inline(name, mime));
}
const notice = [
  "React-LICENSE.txt",
  "ReactDOM-LICENSE.txt",
  "Manrope-license.txt",
  "Tailwind-LICENSE.txt",
]
  .map((f) => read("public/" + f, "utf8"))
  .join("\n")
  .replaceAll("--", "–");
const html = `<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><meta name="referrer" content="no-referrer"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src data:; media-src data:; script-src 'unsafe-inline'; font-src data:; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'"><title>Yankı · 12 Yanıt Geldi. Kaçı Gerçekten İlgilendi?</title><style>${css}</style></head><body><div id="app"></div><noscript>JavaScript gerekli.</noscript><script>${js.replace(/<\/script/gi, "<\\/script")}</script><!--${notice}--></body></html>`;
writeFileSync("Yanki.html", html);
console.log("Yanki.html", Buffer.byteLength(html), "bytes");
