import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one unhedged sentence, 86 characters. An LGTM on an agent's
// pull request is not a review — it is a wager that the reviewer never
// actually read the diff.
const TAKE =
  "Every 'LGTM' on an agent's pull request is a bet the reviewer didn't actually read it.";

// Self-check the gate before writing: UTF-8 text, 1 to 199 characters,
// not only white space. Fail loudly instead of writing an invalid entry.
const length = [...TAKE].length;
if (length < 1 || length > 199 || TAKE.trim().length === 0) {
  throw new Error(`invalid entry: ${length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TAKE, "utf8");
