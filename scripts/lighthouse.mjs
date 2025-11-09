import { execSync } from "node:child_process";

const preset = process.argv.includes("--preset=desktop") ? "desktop" : "mobile";
const url = "http://localhost:3000";
console.log(`[LH] running lighthouse for ${url} (${preset})`);
execSync(
  `npx lighthouse ${url} --preset=${preset} --quiet --output json --output html --output-path=./.lh-${preset}.html`,
  { stdio: "inherit" }
);
console.log(`[LH] done -> ./.lh-${preset}.html`);

