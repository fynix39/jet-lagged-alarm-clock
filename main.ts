import { mkdirSync, writeFileSync } from "node:fs";

// Setup carries the concrete alarm detail (rang at 7, thrown); the punch
// lands on the clock-specific twist: a throw so hard it changed time zones.
const setup =
  "Last time I rang at 7, you threw me so hard I woke up in a different time zone";
const punch = "so today I'm jet-lagged";
const line = `${setup}, ${punch}.`;

if (line.length < 1 || line.length > 200 || line.includes("\n")) {
  throw new Error(`entry must be one line of 1-200 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
