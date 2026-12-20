import assert from "node:assert/strict";
import { test } from "node:test";
import { createCommandRegistry } from "../dist-lib/clarity.js";

test("scoped registry, immutable snapshots and safe cleanup", () => {
  const app = createCommandRegistry([{ id: "home" }]);
  const first = app.getSnapshot();
  let changes = 0;
  const stop = app.subscribe(() => changes++);
  const dispose = app.register({ id: "plugin" });
  assert.deepEqual(first, [{ id: "home" }]);
  assert.equal(app.getSnapshot().length, 2);
  assert.throws(() => app.register({ id: "plugin" }));
  assert.throws(() => app.register({ id: " " }));
  dispose();
  const remove = app.register({ id: "plugin" });
  dispose();
  assert.equal(app.getSnapshot().length, 2);
  stop();
  remove();
  assert.equal(changes, 3);
  assert.deepEqual(app.getSnapshot(), first);
  assert.equal(createCommandRegistry().getSnapshot().length, 0);
});
