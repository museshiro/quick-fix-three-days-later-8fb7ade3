import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Day 3 update: quick fix shipped! The button works, plus I rewrote the backend, renamed the product to match the new architecture, and sent the old code a thank-you card for its service.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch {
  try {
    mkdirSync("output", { recursive: true });
    writeFileSync("output/entry.txt", line + "\n", "utf8");
  } catch {
    // Nothing else to do; keep the program quiet and dependency-free.
  }
}
