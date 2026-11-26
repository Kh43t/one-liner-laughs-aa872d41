// One-Liner Laughs entry: a single original joke, at most 200 characters.
// Chosen joke: self-match on a dating app, double twist (match yourself,
// then both ghost each other) — clear setup + payoff, fresh, tight.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE = "I matched with myself on a dating app — we both ghosted each other.";

// Guard the gate: entry.txt must be 1-200 characters of non-whitespace UTF-8.
if ([...JOKE].length < 1 || [...JOKE].length > 200 || JOKE.trim().length === 0) {
  throw new Error(`Joke must be 1-200 characters, got ${[...JOKE].length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
