import { access, cp, rm } from "node:fs/promises";
import { isAbsolute, relative, resolve, sep } from "node:path";

const [directory] = process.argv.slice(2);
if (!directory) throw new Error("Provide a path to the contract-review-platform experience build.");

const source = resolve(directory);
const target = resolve(import.meta.dirname, "src", "experience");
const sourceFromTarget = relative(target, source);
if (sourceFromTarget !== ".." && !sourceFromTarget.startsWith(`..${sep}`) && !isAbsolute(sourceFromTarget)) {
  throw new Error("Use an experience build outside the portfolio's src/experience directory.");
}

await access(resolve(source, "index.html"));
await access(resolve(source, "assets"));
await rm(target, { recursive: true, force: true });
await cp(resolve(source, "assets"), resolve(target, "assets"), { recursive: true });
await cp(resolve(source, "index.html"), resolve(target, "index.html"));
console.log(`Staged ${target}`);
