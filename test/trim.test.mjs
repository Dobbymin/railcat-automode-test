import assert from "node:assert/strict";
import { test } from "node:test";
import { run } from "../src/commands/trim.mjs";

test("trim strips edges and collapses spaces", () => assert.equal(run(["  a   b "]), "a b"));
test("trim needs text", () => assert.throws(() => run([]), /text is required/));
