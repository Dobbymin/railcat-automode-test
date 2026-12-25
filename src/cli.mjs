#!/usr/bin/env node
// Each file in src/commands is one command: the file name is the command name.
import fs from "node:fs";

const names = fs.readdirSync(new URL("./commands/", import.meta.url)).map((file) => file.replace(/\.mjs$/, "")).sort();
const [name, ...args] = process.argv.slice(2);

if (!names.includes(name)) {
  console.error(`usage: cli.mjs <${names.join("|")}> [text...]`);
  process.exit(1);
}
const { run } = await import(`./commands/${name}.mjs`);
try {
  console.log(run(args));
} catch (error) {
  console.error(`${name}: ${error.message}`);
  process.exit(1);
}
