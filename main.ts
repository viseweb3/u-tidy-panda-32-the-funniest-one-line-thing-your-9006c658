// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";

// Last words of a laptop at 1%: resigned, not panicked. It is not dying
// on you; it is sparing you, and it wants you to know that.
const entry = "I have seen your search history. This is mercy.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
