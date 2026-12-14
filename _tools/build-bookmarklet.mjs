// Builds 01_add-offers/bookmarklet.txt from 01_add-offers/add-all-offers.js.
// Run from the repo root: node _tools/build-bookmarklet.mjs
import { readFileSync, writeFileSync } from "node:fs";
const src = readFileSync("01_add-offers/add-all-offers.js", "utf8")
  .split("\n").filter(l => !l.trim().startsWith("//")).join("\n");
new Function(src); // throws on a syntax error
writeFileSync("01_add-offers/bookmarklet.txt", "javascript:" + encodeURIComponent(src));
console.log("wrote 01_add-offers/bookmarklet.txt");
