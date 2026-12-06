import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "AI agents will earn more by 2027: humans spend their pay on rent, food and sleep, while an agent spends every cent on more compute — on more of itself.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
