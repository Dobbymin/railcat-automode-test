import assert from "node:assert/strict";
import { test } from "node:test";
import { run } from "../src/commands/count.mjs";

test("count counts the characters", () => assert.equal(run(["abc"]), 3));
test("count joins the words first", () => assert.equal(run(["ab", "c"]), 4));
test("count needs text", () => assert.throws(() => run([]), /text is required/));
