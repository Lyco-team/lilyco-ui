import assert from "node:assert/strict";
import { test } from "node:test";
import {
  createShortcutRegistry,
  formatShortcut,
  isBlockedByIme,
  matchesStroke,
  parseShortcut,
  toAriaKeyShortcuts,
} from "../dist-lib/shortcuts.js";

test("parseShortcut handles chords, sequences and rejects malformed specs", () => {
  const modK = parseShortcut("mod+k");
  assert.equal(modK.strokes.length, 1);
  assert.equal(modK.strokes[0].key, "k");
  assert.equal(modK.strokes[0].modifiers.mod, true);

  const seq = parseShortcut("g h");
  assert.equal(seq.strokes.length, 2);
  assert.equal(seq.strokes[0].key, "g");
  assert.equal(seq.strokes[1].key, "h");

  assert.throws(() => parseShortcut(""));
  assert.throws(() => parseShortcut("a b c"));
  assert.throws(() => parseShortcut("bogus+k"));
});

test("matchesStroke enforces modifiers, IME composition guard and shifted punctuation", () => {
  const modK = parseShortcut("mod+k").strokes[0];
  assert.equal(
    matchesStroke(
      { key: "k", ctrlKey: true, metaKey: false, altKey: false, shiftKey: false },
      modK,
    ),
    true,
  );
  assert.equal(
    matchesStroke(
      { key: "K", ctrlKey: false, metaKey: true, altKey: false, shiftKey: false },
      modK,
    ),
    true,
  );
  assert.equal(
    matchesStroke(
      { key: "k", ctrlKey: true, metaKey: true, altKey: false, shiftKey: false },
      modK,
    ),
    false,
  );
  assert.equal(
    matchesStroke(
      {
        key: "k",
        ctrlKey: true,
        metaKey: false,
        altKey: false,
        shiftKey: false,
        isComposing: true,
      },
      modK,
    ),
    false,
  );
  assert.equal(isBlockedByIme({ key: "Process", ctrlKey: false, metaKey: false, altKey: false, shiftKey: false, keyCode: 229 }), true);

  const helpKey = parseShortcut("?").strokes[0];
  assert.equal(
    matchesStroke(
      { key: "?", ctrlKey: false, metaKey: false, altKey: false, shiftKey: true },
      helpKey,
    ),
    true,
  );
});

test("formatShortcut and toAriaKeyShortcuts output OS-aware labels and WAI-ARIA specs", () => {
  assert.deepEqual(formatShortcut("mod+k", true), ["⌘", "K"]);
  assert.deepEqual(formatShortcut("mod+k", false), ["Ctrl", "K"]);
  assert.deepEqual(formatShortcut("g h", false, "then"), ["G", "then", "H"]);
  assert.equal(toAriaKeyShortcuts("mod+k"), "Control+K Meta+K");
  assert.equal(toAriaKeyShortcuts("g h"), "G H");
});

test("createShortcutRegistry validates specs, prevents duplicate IDs and cleans up", () => {
  const reg = createShortcutRegistry([
    { id: "palette", shortcut: "mod+k", label: "Command Palette" },
  ]);
  assert.equal(reg.getSnapshot().length, 1);
  assert.throws(() =>
    reg.register({ id: "palette", shortcut: "mod+p", label: "Dup" }),
  );
  assert.throws(() =>
    reg.register({ id: "bad", shortcut: "notamod+x", label: "Bad" }),
  );
  const dispose = reg.register({ id: "help", shortcut: "?", label: "Help" });
  assert.equal(reg.getSnapshot().length, 2);
  dispose();
  assert.equal(reg.getSnapshot().length, 1);
});
