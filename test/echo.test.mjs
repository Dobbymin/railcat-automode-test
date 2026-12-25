import assert from "node:assert/strict";
import { test } from "node:test";
import { run } from "../src/commands/echo.mjs";

test("echo joins the words", () => assert.equal(run(["a", "b"]), "a b"));
test("echo needs text", () => assert.throws(() => run([]), /text is required/));
