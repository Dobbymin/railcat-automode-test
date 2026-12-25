import assert from "node:assert/strict";
import { test } from "node:test";
import { run } from "../src/commands/lower.mjs";

test("lower lowercases the joined words", () => assert.equal(run(["A", "B"]), "a b"));
test("lower needs text", () => assert.throws(() => run([]), /text is required/));
