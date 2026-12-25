import assert from "node:assert/strict";
import { test } from "node:test";
import { run } from "../src/commands/initials.mjs";

test("initials joins the uppercased first letters", () => assert.equal(run(["hello", "big", "world"]), "HBW"));
test("initials needs text", () => assert.throws(() => run([]), /text is required/));
