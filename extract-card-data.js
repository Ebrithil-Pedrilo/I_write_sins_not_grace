"use strict";

// Gera mecanicamente o catálogo do Tower Defense a partir da fonte estável.
// Execute novamente sempre que WARLORDS ou CARDS mudar no HTML legado.
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const sourcePath = path.resolve(__dirname, "..", "index__1.html");
const outputPath = path.resolve(__dirname, "card-data.js");
const html = fs.readFileSync(sourcePath, "utf8");

function extractConst(name, nextMarker) {
  const start = html.indexOf(`const ${name} =`);
  const end = html.indexOf(nextMarker, start);
  if (start < 0 || end < 0) throw new Error(`Não foi possível extrair ${name}.`);
  return html.slice(start, end);
}

const declarations = [
  extractConst("WARLORDS", "\n\n/* ---------------- CARTAS"),
  extractConst("CARDS", "\n\nconst LANES")
].join("\n");

const context = {};
vm.createContext(context);
vm.runInContext(`${declarations}\nthis.result = { warlords: WARLORDS, cards: CARDS };`, context);

const payload = JSON.stringify(context.result, null, 2);
const output = `(function (root, factory) {\n  const data = factory();\n  if (typeof module === "object" && module.exports) module.exports = data;\n  else root.GuthologyCardData = data;\n})(typeof globalThis !== "undefined" ? globalThis : this, function () {\n  "use strict";\n  return Object.freeze(${payload});\n});\n`;

fs.writeFileSync(outputPath, output, "utf8");
console.log(`Catálogo gerado: ${Object.keys(context.result.cards).length} cartas e ${Object.keys(context.result.warlords).length} warlords.`);
