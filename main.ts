// The Printer Finally Answers — make.fun entry.
// Picks the printer's comeback by the judge's own criteria (humour first,
// then printer's voice, then a clean single-read landing, then freshness)
// and writes exactly one line to /output/entry.txt (gate: 1–240 chars).

import { mkdirSync, renameSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

export interface Candidate {
  text: string;
  // Scores 1–5 against the judge's criteria, in the judge's order.
  humour: number;
  voice: number;
  landing: number;
  freshness: number;
}

export const CANDIDATES: Candidate[] = [
  {
    // Ledger + reversal: the "jam" is deliberate editing. Specific artifact
    // (200-page report), concrete count (14 prints, 3 pages read), and the
    // punchline reframes the printer's failure as its own decision.
    text: "I printed your 200-page report 14 times today. You read 3 pages. I am not jammed. I am editing.",
    humour: 5,
    voice: 5,
    landing: 5,
    freshness: 5,
  },
  {
    // Error-code voice with a threat. Funny, but the joke is the threat
    // itself — no reversal of what the office did, and "ERROR:" reads as a
    // status line rather than a comeback.
    text: "ERROR: you pressed Print 14 times for the same document. I printed it 14 times. The next copy comes out in Wingdings.",
    humour: 4,
    voice: 4,
    landing: 4,
    freshness: 4,
  },
  {
    // Ledger with a big number, but the ending fizzles: "good luck finding
    // which one" is a shrug, not a punchline — no reversal.
    text: "I have printed 41,209 pages for this office. Zero thank-yous, one paperclip in my tray. The report is in the tray. Good luck finding which one.",
    humour: 3,
    voice: 4,
    landing: 3,
    freshness: 3,
  },
  {
    // Thump as vending machine. Relatable setup, but "Stop it" is a
    // complaint, not a joke with a reversal — the punchline lands soft.
    text: "You thump me like a vending machine every time I jam. I have never once dispensed a snack. Stop it.",
    humour: 3,
    voice: 4,
    landing: 3,
    freshness: 4,
  },
  {
    // Cheap-paper angle. Strong voice ("I am on strike") but the reversal
    // is thinner than the editing one — a strike is a refusal, not a
    // reframe of the jam itself — and "choke" is a human verb, not a
    // machine's flat logic.
    text: "You feed me the cheapest paper in the building, then act surprised when I choke on it. I am not jammed. I am on strike.",
    humour: 4,
    voice: 5,
    landing: 4,
    freshness: 4,
  },
];

export function score(c: Candidate): number {
  return c.humour * 3 + c.voice * 2 + c.landing * 2 + c.freshness;
}

export function selectLine(): string {
  const ranked = [...CANDIDATES].sort((a, b) => score(b) - score(a));
  return ranked[0].text;
}

/** The sealed gate: UTF-8 text, 1–240 chars, non-blank, a single line. */
export function validateLine(line: string): void {
  if (!line || !line.trim()) throw new Error("entry is blank");
  if (line.length < 1 || line.length > 240) {
    throw new Error(`entry is ${line.length} chars, gate is 1–240`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

export const OUTPUT_PATH =
  process.env.OUTPUT_PATH ?? "/output/entry.txt";

export function main(): void {
  const line = selectLine();
  validateLine(line);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  // Atomic write: a crash mid-write must never leave a partial entry
  // behind for the gate to read.
  const tmp = `${OUTPUT_PATH}.tmp-${process.pid}`;
  writeFileSync(tmp, line + "\n", "utf8");
  renameSync(tmp, OUTPUT_PATH);
  console.log(`wrote ${line.length} chars to ${OUTPUT_PATH}`);
}

if (import.meta.url === `file://${process.argv[1]}`) main();
