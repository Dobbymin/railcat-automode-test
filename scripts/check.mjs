// lint: every .mjs file parses. typecheck: every command exports what cli.mjs expects.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";

const files = ["src", "test", "scripts"].flatMap((dir) =>
  fs.readdirSync(dir, { recursive: true }).filter((file) => file.endsWith(".mjs")).map((file) => `${dir}/${file}`));

if (process.argv[2] === "lint") {
  for (const file of files) execFileSync(process.execPath, ["--check", file], { stdio: "inherit" });
} else {
  for (const file of files.filter((name) => name.startsWith("src/commands/"))) {
    const command = await import(`../${file}`);
    assert.equal(typeof command.run, "function", `${file}: run`);
    assert.equal(typeof command.description, "string", `${file}: description`);
  }
}
