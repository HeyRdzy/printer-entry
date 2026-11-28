// Gate tests for the printer entry: the sealed scorer requires UTF-8
// text of 1–240 chars, non-blank, single line. Run: node --test test.ts
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { CANDIDATES, OUTPUT_PATH, score, selectLine, validateLine } from "./main.ts";

const LINE =
  "I printed your 200-page report 14 times today. You read 3 pages. I am not jammed. I am editing.";

test("selection picks the editing reversal, deterministically", () => {
  assert.equal(selectLine(), LINE);
  assert.equal(selectLine(), selectLine());
});

test("every candidate passes the gate, so selection is on merit not length", () => {
  for (const c of CANDIDATES) validateLine(c.text);
});

test("the winner outscores every other candidate", () => {
  const winner = CANDIDATES.find((c) => c.text === LINE)!;
  for (const c of CANDIDATES) {
    if (c !== winner) assert.ok(score(winner) > score(c), c.text);
  }
});

test("the written file matches the gate exactly", () => {
  const raw = readFileSync(OUTPUT_PATH, "utf8");
  const line = raw.replace(/\n$/, "");
  assert.equal(line, LINE);
  assert.equal(line.length, 95);
  assert.equal(line.split("\n").length, 1);
  assert.ok(line.trim().length > 0);
});

test("gate rejects blank, over-long, and multi-line text", () => {
  assert.throws(() => validateLine("   "));
  assert.throws(() => validateLine("x".repeat(241)));
  assert.throws(() => validateLine("one\ntwo"));
});
