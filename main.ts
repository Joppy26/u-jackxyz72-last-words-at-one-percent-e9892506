// Last Words at One Percent
// Writes the final line a phone battery speaks at 1% before the screen
// goes black, to /output/entry.txt. One line, nothing else.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I warned you at 20%, begged at 10%, screamed at 5%, and you still opened one more video. The charger was right there. Tell it I died judging you.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
