const assert = require("node:assert/strict");

module.exports = async function checkClarity(page) {
  const dialog = page.locator(".lc-dialog[open]");
  const trigger = page.locator(".lc-trigger:not(.lc-help-trigger)");
  const field = dialog.getByRole("combobox");
  await page.goto(new URL("/", page.url()).href);
  await trigger.waitFor();
  await page.keyboard.press("Control+k");
  await field.fill("clarity");
  await page.keyboard.press("Enter");
  await page.waitForURL("**/?guide=clarity");
  await page.locator(".lc-shell").waitFor();
  await trigger.click();
  assert.equal(await field.evaluate((e) => e === document.activeElement), true);
  const current = () =>
    dialog
      .locator('[cmdk-item][aria-selected="true"]')
      .getAttribute("data-value");
  assert.equal(await current(), "moji");
  await page.keyboard.press("ArrowDown");
  assert.equal(await current(), "plans");
  await field.fill("zzzzzzzzzz");
  await dialog.locator("[cmdk-empty]").waitFor();
  await page.keyboard.press("Escape");
  await dialog.waitFor({ state: "hidden" });
  assert.ok(await trigger.evaluate((e) => e === document.activeElement));
  await page.keyboard.press("Meta+k");
  await field.fill("主题");
  const before = await page.locator(".lc-shell").getAttribute("data-mode");
  await page.keyboard.press("Enter");
  await page.waitForSelector(
    '.lc-shell[data-mode="' + (before === "light" ? "dark" : "light") + '"]',
  );
  await trigger.click();
  await dialog.locator('[cmdk-group=""][data-value="recent"]').waitFor();
  assert.deepEqual(
    await page.evaluate(() =>
      JSON.parse(localStorage.getItem("lyco.clarity.recent")),
    ),
    ["theme"],
  );
  await page.keyboard.press("Escape");
  const inline = page.locator("main [cmdk-input]");
  await inline.focus();
  await page.keyboard.press("Control+k");
  assert.equal(await dialog.count(), 0);
  await inline.blur();
  await page.evaluate(() =>
    window.dispatchEvent(
      new KeyboardEvent("keydown", {
        ctrlKey: true,
        key: "k",
        isComposing: true,
      }),
    ),
  );
  assert.equal(await dialog.count(), 0);
  for (const locale of ["zh-CN", "en"]) {
    for (const colorScheme of ["light", "dark"]) {
      await page.evaluate(
        ({ lang, mode }) => {
          localStorage.setItem("lyco.language", lang);
          localStorage.setItem("lyco.mode", mode);
        },
        { lang: locale.slice(0, 2), mode: colorScheme },
      );
      await page.reload();
      await page.waitForSelector(
        'html[lang="' +
          locale +
          '"] .lc-shell[data-mode="' +
          colorScheme +
          '"]',
      );
      for (const width of [320, 390, 768, 1440]) {
        await page.setViewportSize({ width, height: 800 });
        await trigger.click();
        await field.waitFor();
        assert.ok(
          await page.evaluate(() =>
            [
              document.documentElement,
              document.querySelector("dialog[open]"),
              document.querySelector("main"),
            ].every((el) => el.scrollWidth <= el.clientWidth + 1),
          ),
        );
        await page.keyboard.press("Escape");
      }
    }
  }
  console.log(
    "Clarity: workshop shortcut, navigation, aliases, focus, recents, IME, languages, themes and widths passed",
  );
};
