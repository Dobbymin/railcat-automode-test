import assert from "node:assert/strict";
import { test } from "node:test";
import { run } from "../src/commands/reverse.mjs";

test("reverse flips the characters", () => assert.equal(run(["abc"]), "cba"));
test("reverse joins the words first", () => assert.equal(run(["ab", "c"]), "c ba"));
test("reverse needs text", () => assert.throws(() => run([]), /text is required/));
