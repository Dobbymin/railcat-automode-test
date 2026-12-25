import assert from "node:assert/strict";
import { test } from "node:test";
import { run } from "../src/commands/upper.mjs";

test("upper uppercases the joined words", () => assert.equal(run(["a", "b"]), "A B"));
test("upper needs text", () => assert.throws(() => run([]), /text is required/));
