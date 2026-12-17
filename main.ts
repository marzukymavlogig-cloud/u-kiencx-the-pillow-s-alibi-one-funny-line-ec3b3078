// The Pillow's Alibi: One Funny Line — make.fun entry
// Writes one funny line (1–160 chars, UTF-8) spoken by a pillow defending
// itself for making its owner late, to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt), per the bounty gate. Node 22, no deps.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Drafts considered (23; chars counted without the trailing newline):
//  1. (107) I didn't make you late; I held your head hostage until your
//     dreams filed a noise complaint about the alarm.
//  2. (107) Your alarm rang, you snoozed, then you blamed the one employee
//     here who literally has no arms to shake you.
//  3. (109) I tried to wake you — I went flat, cold, and lumpy, and you
//     just flipped me over and called it the cool side.
//  4. (105) Blame the mattress: it pays me in feathers to keep you, and
//     honestly, the benefits were too soft to quit.
//  5. (107) You weren't late, you were in a hostage negotiation — I asked
//     for five more minutes and you brought snacks.
//  6. (93) I only held you down because your 2 a.m. scrolling left me on
//     call, and overtime is overtime.
//  7. (105) The alarm did its job, you did yours — hitting snooze — I just
//     provided the crime scene, soft and dented.
//  8. (104) If I'm guilty, so is your head: it came back three times after
//     the alarm, begging for 'one more minute.'
//  9. (103) I didn't hide the morning; you buried your face in me to avoid
//     it, then called my silence a conspiracy.
// 10. (104) Call me an accomplice if you must, but you were the one
//     whispering 'just five minutes' into my feathers.
// 11. (108) I kept you asleep because you drooled on me all night —
//     consider it emotional support with a revenge clause.
// 12. (100) Your boss thinks traffic did this; between us, it was you using
//     me as a snooze button with stuffing.
// 13. (100) I would've pushed you out of bed, but I'm a pillow — my only
//     weapon is being tragically comfortable.
// 14. (98) Don't blame me: you set three alarms, ignored two, and promoted
//     me from bedding to getaway driver.
// 15. (112) I held still while you slept through the alarm — that's not a
//     crime, that's literally my entire job description.
// 16. (108) You call it oversleeping; I call it you finally listening to
//     the only coworker who never schedules meetings.
// 17. (117) I tried tough love: I slid to the floor at 6 a.m. You retrieved
//     me. Twice. That's not my alibi failing, that's yours.
// 18. (95) Blame your dreams: they kept ordering sequels, and I was just
//     the screen you face-planted into.
// 19. (106) If I wanted you late, I'd have hidden your keys; I just lay
//     there being soft, which apparently was enough.
// 20. (95) The alarm betrayed you first — it let you snooze. I merely
//     offered the getaway, in memory foam.
// 21. (126) You set three alarms, ignored two, then promoted me from
//     bedding to getaway driver — I don't even have a license, I'm stuffed.
// 22. (121) You confessed everything to me at 2 a.m., then expected me to
//     snitch to the 7 a.m. alarm? I'm a pillow, not an informant.
// 23. (142) CHOSEN, below.
//
// Why 23 wins: the brief is a defence, so it opens as a plea ("not
// guilty") and closes on a courtroom twist the setup hides — the pillow
// is not the culprit but the evidence. The middle is three pillow-only
// exhibits (drooled on, flipped for the cool side, begged for five more
// minutes), so the voice could belong to nothing else, and the last beat
// is also what made the owner late. One line, one joke, no padding: the
// laugh lands on the final word in a single reading. Runners-up 21
// (getaway driver) and 22 (informant) are strong twists but explain the
// lateness less directly; 3 (cool side alone) is the most common angle
// and is absorbed here as evidence instead.
const ENTRY =
  "I plead not guilty: you drooled on me, flipped me for the cool side, and begged for five more minutes — I'm not the culprit, I'm the evidence.";

const MIN_CHARS = 1;
const MAX_CHARS = 160;

function assertValidEntry(text: string): number {
  // Code-point count, so the em dash counts once as a reader counts it.
  // The trailing newline written to entry.txt is included in the budget
  // check below (chars + 1), keeping the file itself within the cap.
  const chars = [...text].length;
  if (text.includes("\n") || text.includes("\r")) {
    console.error("entry must be a single line with no line breaks");
    process.exit(1);
  }
  if (
    chars < MIN_CHARS ||
    chars + 1 > MAX_CHARS ||
    text.trim().length === 0
  ) {
    console.error(
      `entry.txt would violate the gate: ${chars} chars (need ${MIN_CHARS}–${MAX_CHARS}, non-blank)`,
    );
    process.exit(1);
  }
  return chars;
}

const chars = assertValidEntry(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(ENTRY);
console.log(`(${chars} chars -> ${join(outDir, "entry.txt")})`);
