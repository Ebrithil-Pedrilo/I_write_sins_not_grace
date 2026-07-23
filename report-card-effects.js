"use strict";

const data = require("./card-data.js");
const groups = new Map();
for (const [id, card] of Object.entries(data.cards)) {
  const kind = card.onPlay?.k;
  if (!kind) continue;
  if (!groups.has(kind)) groups.set(kind, []);
  groups.get(kind).push({ id, type: card.type, target: card.targetUnit || null, effect: card.onPlay });
}
for (const [kind, cards] of [...groups.entries()].sort(([a], [b]) => a.localeCompare(b))) {
  console.log(`\n${kind} (${cards.length})`);
  for (const card of cards) console.log(JSON.stringify(card));
}
