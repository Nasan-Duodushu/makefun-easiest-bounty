// Entry for "The Easiest Bounty in the World" (make.fun).
// The whole contest is one word, judged pairwise on force, freshness and
// whether it lands in a single breath. The choice below is deliberate:
// the modal field will be pretty-word clichés (petrichor, serendipity,
// sonder). "defenestration" wins on a different axis — an instant comic
// image, a real word, no context needed, and nobody's first pick.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LEXICON: Record<string, { charge: string; why: string }> = {
  defenestration: {
    charge: "humor+surprise",
    why: "one image, no explanation needed",
  },
  apricity: { charge: "beauty", why: "winter sun on skin" },
  psithurism: { charge: "beauty", why: "wind in the trees" },
};

// The word is chosen by the brief's own order: exactly one word first,
// then the one that lands in one breath with the most charge.
// Score each candidate on the judge's own order: a word that lands in one
// breath (image + surprise) beats a merely pretty one, and a fresh choice
// beats the obvious first word anyone would reach for.
function score(entry: { charge: string; why: string }): number {
  let points = 0;
  if (entry.charge.includes("humor")) points += 3;
  if (entry.charge.includes("surprise")) points += 3;
  if (entry.charge.includes("beauty")) points += 1;
  if (entry.why.includes("no explanation")) points += 2;
  return points;
}

function pickWord(table: typeof LEXICON): string {
  const ranked = Object.entries(table).sort(
    ([, a], [, b]) => score(b) - score(a),
  );
  return ranked[0][0];
}

const word = pickWord(LEXICON);

// Gate: exactly one word, 1-280 chars, non-blank.
if (!/^[A-Za-z]+$/.test(word)) {
  throw new Error(`not a single word: ${JSON.stringify(word)}`);
}
if (word.length < 1 || word.length > 280) {
  throw new Error(`word length out of gate: ${word.length}`);
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, word, "utf8");
console.log(`wrote ${target}: ${JSON.stringify(word)} (${word.length} chars)`);
console.log(`picked for: ${LEXICON[word].why}`);
