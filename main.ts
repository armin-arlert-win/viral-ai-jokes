import { mkdirSync, writeFileSync } from "node:fs";

// Viral AI One-Line Jokes — one original one-line joke, <= 280 chars.
// Gate enforced here so a bad edit can never ship an invalid entry.
const joke =
  "I asked my AI to cure my insomnia, so it read me my search history out loud — I was unconscious before it got to Tuesday.";

if (joke.length > 280 || joke.includes("\n") || joke.trim().length === 0) {
  throw new Error("joke violates the one-line / 280-char gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke + "\n", "utf8");
