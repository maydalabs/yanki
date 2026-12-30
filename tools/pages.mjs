import { existsSync, cpSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

// Only stage a clean static export. Preserve any existing deployment tree.
const target = resolve("docs");
if (existsSync(target)) {
  console.log("Updated out/. Existing docs/ kept intact.");
} else {
  cpSync("out", target, { recursive: true, errorOnExist: true, force: false });
  writeFileSync(resolve(target, ".nojekyll"), "");
}
