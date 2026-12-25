import assert from "node:assert/strict";
import { test } from "node:test";
import { run } from "../src/commands/words.mjs";

test("words counts the words", () => assert.equal(run(["a", "bb", "c"]), 3));
test("words needs text", () => assert.throws(() => run([]), /text is required/));
