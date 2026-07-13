import { writeFileSync, mkdirSync } from "fs";
import { Hero } from "./layouts/Hero";
import { buildREADME } from "./layouts/README";
import { readFileSync } from "fs";

mkdirSync("./assets/generated", { recursive: true });

writeFileSync("./assets/generated/hero-dark.svg", Hero("dark"));
writeFileSync("./assets/generated/hero-light.svg", Hero("light"));

const existing = readFileSync("./README.md", "utf8");
writeFileSync("./README.md", buildREADME(existing));

console.log("✓ README generated");
