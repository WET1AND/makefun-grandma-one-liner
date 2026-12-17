// Revision after review: 115/120, church-twice detail kept, as written.
// Entry: grandma's funniest one-liner, cap 120 chars, her voice.
// The voice is passive-aggressive love: "no rush at all" is the
// setup every grandchild recognises before the guilt arrives.
// Telling the whole church, twice, is the specific social detail
// that makes it a grandma text instead of a generic guilt joke.
// The punchline is her public relations, not the phone call, so
// the twist lands in the last clause where it belongs.
// It works in one read, needs no context, and sounds like a real
// message she would send with perfect punctuation and no emoji.
// Soup and weather candidates were warmer but less sharp; the
// church detail beat them pairwise on voice and memorability.
// Eight candidates were pairwise-judged in candidates.md.
// Title is the sentence itself, matching the short-hook board pattern.
// Length is guarded in code so an over-cap edit fails loudly.
// Output goes to /output/entry.txt with a trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "Call when you can, no rush at all — I only told the whole church, twice, that you're too busy for your grandmother.";
const CAP = 120;

if ([...text].length > CAP) {
  throw new Error(`entry too long: ${[...text].length}/${CAP}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");
console.log(`${[...text].length}/${CAP} ${text}`);
