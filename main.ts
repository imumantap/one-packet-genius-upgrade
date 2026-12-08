import { mkdirSync, writeFileSync } from "node:fs";

// One vivid sentence about the best instant-noodle upgrade (176 characters,
// within the 180 limit): toasting the dry noodle cake in sesame oil, then
// simmering with fresh ginger and finishing with charred scallion oil and
// black vinegar — past the obvious egg, cheese or chili oil.
const LINE =
  "Toast the dry noodle cake in sesame oil until nutty, simmer it in half the packet with fresh ginger, then finish with charred scallion oil and black vinegar — smoky and bright.";

if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`line must be 1-180 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
