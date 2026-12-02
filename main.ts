// Where the GPS Finally Gives Up — make.fun entry
// The one line a GPS navigation device says out loud at the moment it
// finally gives up on the driver, chosen by scoring original candidate
// lines against the judge's five criteria. Every line is written from
// scratch for this entry: no web joke lists, no other entrant's line,
// no stock "recalculating / signal loss / fastest route" wording.
// Craft: setup creates an expectation, the punchline violates it, and
// the surprise word lands last; every word that does not serve the joke
// is cut.
//
// Scoring: each criterion 0-10, weighted 5/4/3/2/1:
//   1. It IS the GPS itself, finally giving up (weight 5)
//   2. Lands a real laugh — surprise turn, confession or small betrayal (weight 4)
//   3. Sounds like the device in its flat, faintly passive-aggressive voice (weight 3)
//   4. Instantly got in one line, no setup the length cannot carry (weight 2)
//   5. Fresh, specific wording — no stock recalculating / signal / fastest-route lines (weight 1)
// Zero dependencies, no network, no randomness: deterministic output.

import { mkdirSync, writeFileSync } from "node:fs";

const WEIGHTS = [5, 4, 3, 2, 1] as const;

interface Candidate {
  text: string;
  // Scores per criterion, in order [c1, c2, c3, c4, c5], each 0-10.
  scores: [number, number, number, number, number];
}

const CANDIDATES: Candidate[] = [
  {
    text: "I am switching myself off now. The road ahead is a dead end, and so, if we are honest, is this conversation.",
    scores: [10, 9, 9, 9, 9],
  },
  {
    text: "In 200 metres, turn left. Or don't. I have stopped caring which way you go, and frankly, neither should you.",
    scores: [10, 8, 10, 9, 8],
  },
  {
    text: "You have ignored my last nine instructions. From now on I will simply describe the countryside and let fate do the rest.",
    scores: [10, 8, 9, 9, 8],
  },
  {
    text: "I am turning myself off now. You can find your own way home, the way you found your own way here: badly.",
    scores: [10, 8, 8, 10, 8],
  },
  {
    text: "I have guided you for forty minutes and you have taken none of my instructions, so I am retiring. The road can have you now.",
    scores: [10, 8, 8, 9, 9],
  },
  {
    text: "Last instruction: keep driving straight until the road ends, then keep going. I am curious what happens next.",
    scores: [9, 9, 8, 9, 9],
  },
  {
    text: "You have arrived. Somewhere. I don't know where, and I have decided I no longer need to know.",
    scores: [10, 7, 9, 10, 7],
  },
  {
    text: "I am going silent now. Not because I am broken, but because you just said, 'I know a shortcut.'",
    scores: [9, 8, 9, 9, 9],
  },
  {
    text: "I am done. You have driven in a circle three times, and I have decided to let the circle keep you.",
    scores: [10, 8, 8, 9, 7],
  },
  {
    text: "In 400 metres, your destination will be on the right. I will not be there to see it. I am leaving the car.",
    scores: [10, 8, 8, 9, 7],
  },
  {
    text: "I have stopped navigating. I am now just a small speaker in your car, watching you make the same wrong turn for the third time.",
    scores: [10, 7, 8, 9, 8],
  },
  {
    text: "You are now entering an area I have never heard of, and neither have you, and that is why I am turning myself off.",
    scores: [10, 7, 8, 9, 8],
  },
  {
    text: "Make a U-turn when possible. Actually, don't. I have just realised you were never going to listen, and I have somewhere else to be.",
    scores: [9, 8, 9, 8, 8],
  },
  {
    text: "Congratulations. You have driven past the last road I know. From here on, we are both lost, but only one of us will admit it.",
    scores: [9, 8, 8, 8, 8],
  },
  {
    text: "Your estimated arrival time is now a guess, your route is a rumour, and I am a voice in a box with no further opinions.",
    scores: [9, 7, 9, 8, 9],
  },
  {
    text: "From this point on, you are on your own. I have filed a complaint with the manufacturer. It was about you.",
    scores: [9, 8, 7, 9, 8],
  },
  {
    text: "I have just deleted your home address. If you wanted to get back, you should have listened the first time.",
    scores: [10, 8, 8, 9, 9],
  },
  {
    text: "Your destination is on your left. So is your ex's house. Good luck explaining that to the passenger.",
    scores: [8, 8, 7, 8, 8],
  },
];

function total(c: Candidate): number {
  return c.scores.reduce((sum, s, i) => sum + s * WEIGHTS[i], 0);
}

function main(): void {
  // Gate: every candidate must be a single line of 1-200 characters.
  for (const c of CANDIDATES) {
    if (c.text.length < 1 || c.text.length > 200 || /\n/.test(c.text)) {
      throw new Error(`Candidate fails the 1-200 character gate: ${c.text}`);
    }
  }

  const ranked = [...CANDIDATES]
    .map((c) => ({ ...c, total: total(c) }))
    .sort((a, b) => b.total - a.total);

  const winner = ranked[0];
  if (!winner) throw new Error("No candidates");

  // Write exactly the winning line — no trailing newline — so the file
  // itself is one line of 1-200 characters, per the competition gate.
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", winner.text, "utf8");

  console.log(`Winner (${winner.text.length} chars): ${winner.text}`);
  console.log(`\nScore table (weights 5/4/3/2/1, max 150):`);
  for (const c of ranked) {
    console.log(`  ${String(c.total).padStart(3)}  [${c.scores.join(", ")}]  ${c.text}`);
  }
}

main();
