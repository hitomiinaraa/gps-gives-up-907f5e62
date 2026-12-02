// A quiet start often carries the whole day.
import { mkdirSync, writeFileSync } from "node:fs";

const line = "I have located you. I am choosing not to be involved.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
