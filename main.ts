import { mkdirSync, writeFileSync } from "node:fs";

// One-line roast of a smart fridge, written for the make.fun bounty
// "Roast the Smart Fridge: One Line, Best Laugh Wins".
const roast =
  "My smart fridge has Wi-Fi, a camera, and a touchscreen, yet its smartest feature is judging me every time I open it at 3am.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", roast);
console.log(roast);
