import assert from "node:assert/strict";
import { test } from "node:test";

import { currentProcessSummary } from "./pids.ts";

test("currentProcessSummary includes the package name and pid", () => {
  assert.match(currentProcessSummary(), /^@apps\/api:\d+$/);
});