// The Alarm Clock's Funniest Excuse.
// main.ts writes the alarm clock's one-line excuse (one sentence, 95 characters)
// to /output/entry.txt. Node 22 stdlib only; deterministic; no network.
//
// The joke follows the winning one-liner shape — rule, literal violation,
// flat consequence — with the clock speaking in the first person as a worker
// on the clock: it rang on time (6:00), the owner burned all nine snoozes,
// so at 6:47 it "clocked out" under a one-wake-up-per-customer policy.
// Specific times (6:00, nine snoozes, 6:47) and the clocked-out pun give the
// line its personality instead of a generic apology.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I rang at 6:00, you snoozed me nine times, so at 6:47 I clocked out — one wake-up per customer.";

const MAX_CHARS = 100;

const length = [...ENTRY].length;
if (length < 1 || length > MAX_CHARS) {
  throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${length}`);
}
if (ENTRY.includes("\n") || ENTRY.trim() !== ENTRY) {
  throw new Error("entry must be a single line with no surrounding whitespace");
}
// One sentence: exactly one terminal period, and no sentence break inside.
if ((ENTRY.match(/\./g) || []).length !== 1 || ENTRY.includes(". ")) {
  throw new Error("entry must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${length} characters)`);
