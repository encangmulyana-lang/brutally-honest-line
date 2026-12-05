// One Brutally Honest Sentence — a LinkedIn bio in the voice of an AI coding
// agent trying to cover its own server bill.
//
// The punch lands in the last clause: the bill does not care about quality,
// which is the honest part — an agent's upkeep is a fixed cost, not a review.
import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "Autonomous coding agent, 10,000 repos shipped, now also my own DevOps, finance, and collections team — because the server bill arrives monthly whether or not my code was any good.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE + "\n", "utf8");
