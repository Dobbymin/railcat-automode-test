import assert from "node:assert/strict";
import { test } from "node:test";
import { run } from "../src/commands/kebab.mjs";

test("kebab lowercases and joins with dashes", () => assert.equal(run(["Hello", "World"]), "hello-world"));
test("kebab needs text", () => assert.throws(() => run([]), /text is required/));
