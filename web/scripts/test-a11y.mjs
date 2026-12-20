import assert from "node:assert/strict";
import { test } from "node:test";
import {
  FOCUSABLE_SELECTOR,
  getFocusableElements,
  restoreFocus,
  trapFocusKeydown,
} from "../dist-lib/a11y.js";

test("a11y focus utilities handle null/disconnected nodes safely without throwing", () => {
  assert.ok(FOCUSABLE_SELECTOR.includes("button:not([disabled])"));
  assert.deepEqual(getFocusableElements(null), []);
  assert.equal(restoreFocus(null), false);
  assert.equal(restoreFocus(undefined), false);
  assert.equal(
    trapFocusKeydown(
      { key: "Tab", shiftKey: false, preventDefault() {} },
      null,
    ),
    false,
  );
});

test("trapFocusKeydown cycles Tab / Shift+Tab across mock focusable elements", () => {
  const focused = [];
  const makeEl = (name) => ({
    name,
    hasAttribute: () => false,
    getAttribute: () => null,
    focus() {
      focused.push(name);
    },
  });
  const first = makeEl("first");
  const last = makeEl("last");
  const root = {
    querySelectorAll: () => [first, last],
    contains: () => false,
  };
  let prevented = 0;
  const trappedForward = trapFocusKeydown(
    { key: "Tab", shiftKey: false, preventDefault: () => prevented++ },
    root,
  );
  const trappedBackward = trapFocusKeydown(
    { key: "Tab", shiftKey: true, preventDefault: () => prevented++ },
    root,
  );
  assert.equal(trappedForward, true);
  assert.equal(trappedBackward, true);
  assert.equal(prevented, 2);
  assert.deepEqual(focused, ["first", "last"]);
});
