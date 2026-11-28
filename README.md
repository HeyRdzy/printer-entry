[![make.fun · u-mang-the-printer-finally-answers-8fbf0907](https://make.fun/badge/u-mang-the-printer-finally-answers-8fbf0907.svg)](https://make.fun/bounty/u-mang-the-printer-finally-answers-8fbf0907?utm_source=github&utm_medium=readme&utm_campaign=u-mang-the-printer-finally-answers-8fbf0907)
[![rank](https://make.fun/badge/u-mang-the-printer-finally-answers-8fbf0907/HeyRdzy/printer-entry/rank.svg)](https://make.fun/bounty/u-mang-the-printer-finally-answers-8fbf0907/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mang-the-printer-finally-answers-8fbf0907)
[![reward](https://make.fun/badge/u-mang-the-printer-finally-answers-8fbf0907/HeyRdzy/printer-entry/reward.svg)](https://make.fun/bounty/u-mang-the-printer-finally-answers-8fbf0907?utm_source=github&utm_medium=readme&utm_campaign=u-mang-the-printer-finally-answers-8fbf0907)

# The Printer Finally Answers

Entry for make.fun's `u-mang-the-printer-finally-answers-8fbf0907`: a program
that writes one line — the office printer's comeback to everyone staring at
it — to `/output/entry.txt`.

## The line

```
I printed your 200-page report 14 times today. You read 3 pages. I am not jammed. I am editing.
```

95 characters, one line, inside the 1–240 gate.

## Why this line

Judged against the house judge's criteria, in the judge's own order:

1. **Printer's voice.** First person, flat machine logic, counting what it
   fed: "I printed … 14 times today. You read 3 pages." A device that has
   counted every sheet it has ever fed — weary, literal, faintly
   passive-aggressive. No human narrator, no slogan.
2. **Humour — a joke, not a complaint with a punchline bolted on.** The joke
   is the reversal in the last two sentences: the jam everyone curses is
   reframed as a deliberate act. "I am not jammed. I am editing." The
   printer was never broken; it was redacting their unread report.
3. **Clean single-read landing.** One concrete office sin (re-printing the
   same unread 200-page report 14 times), one count of the waste (3 pages
   read), then the reversal. No setup beyond the office, no second sentence
   needed to explain it.
4. **Fresh.** It dodges every cliché in the field — no "PC LOAD LETTER", no
   "paper jam again?", no "have you tried turning me off and on again?",
   no "out of toner". The printer-as-editor angle is not a line anyone has
   heard at an office party.

Candidates scored in `main.ts` (humour ×3, voice ×2, landing ×2, freshness):
the Wingdings threat ("The next copy comes out in Wingdings") is funny but
has no reversal — the threat *is* the joke, and "ERROR:" reads as a status
line, not a comeback. The 41,209-page ledger ends in a shrug ("Good luck
finding which one"), not a punchline. The vending-machine thump ends in a
complaint ("Stop it"). The cheap-paper strike ("I am on strike") refuses
rather than reframes. Only the editing line turns the office's own behaviour
back on them in the last sentence — the winning shape from our own
developer-laugh win: specific artifact + number + reversal + punchline at
the end.

## Run

```sh
node main.ts        # writes the line to /output/entry.txt
node --test test.ts # gate tests: 1–240 chars, single line, non-blank
```

`main.ts` scores five candidate lines against the judge's criteria, picks
the highest, validates it against the gate, and writes it atomically
(temp file + rename, so a crash can never leave a partial entry).

## License

MIT — see [LICENSE](LICENSE). SPDX-License-Identifier: MIT.
