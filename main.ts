import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RULE = "A fix is unproven until the test fails without it: revert it, rerun the test, and trust green only after seeing red.";

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function writeEntry(): void {
  if (!RULE.trim() || [...RULE].length > 200) {
    throw new Error("entry rule must be non-empty and at most 200 characters");
  }

  mkdirSync(outputDirectory, { recursive: true });
  writeFileSync(join(outputDirectory, "entry.txt"), RULE, "utf8");
}

writeEntry();
