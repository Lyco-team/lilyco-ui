// Run after build and build:lib. Only local assets and synthetic examples.
const assert = require("node:assert/strict");
const { chromium } = require("playwright-core");
const { execFileSync } = require("node:child_process");
const fs = require("node:fs");
(async () => {
  const { preview } = await import("vite");
  const server = await preview({
    preview: { host: "127.0.0.1", port: 0, open: false },
  });
  const tmp = fs.mkdtempSync("./.guide-check-");
  let browser;
  try {
    browser = await chromium.launch({
      executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    });
    const page = await browser.newPage();
    page.setDefaultTimeout(6000);
    const errors = [];
    page.on("pageerror", (err) => errors.push(err.message));
    await page.route("**/*", (r) =>
      new URL(r.request().url()).hostname === "127.0.0.1"
        ? r.continue()
        : r.abort(),
    );
    await page.goto(
      "http://127.0.0.1:" +
        server.httpServer.address().port +
        "/?component=MoonlightBeams",
    );
    const active = page.locator("[data-example=active]");
    await active.waitFor();
    const save = async (name) =>
      fs.writeFileSync(tmp + "/" + name + ".tsx", await active.innerText());
    for (const [i, match] of Array.from(
      fs
        .readFileSync("COMPONENTS.md", "utf8")
        .matchAll(/```tsx\n([\s\S]*?)```/g),
    ).entries()) {
      fs.writeFileSync(tmp + "/doc-" + i + ".tsx", match[1]);
    }
    const units = await page
      .locator("[data-unit]")
      .evaluateAll((nodes) => nodes.map((n) => n.dataset.unit));
    assert.equal(units.length, 17);
    for (const id of units) {
      await page.locator('[data-unit="' + id + '"]').click();
      await save(id);
      assert.equal(
        await page.locator('dl[aria-label="组件接入指南"] dd').count(),
        3,
      );
      if (id.startsWith("Moonlight") || id.startsWith("Effect")) {
        const scope = page
          .locator(id.startsWith("Moonlight") ? ".lyco-moon" : "[data-burst]")
          .first();
        const timing = await scope.evaluate((e) =>
          e
            .getAnimations({ subtree: true })
            .map((a) => a.effect.getTiming().delay),
        );
        assert(
          timing.length > 0 && Math.min(...timing) <= 150,
          id + " did not start promptly",
        );
        if (id === "MoonlightBeams") assert.equal(timing.length, 37);
        if (id === "MoonlightShutters") assert.equal(timing.length, 40);
      }
      if (id === "Version2") {
        assert.equal(await page.locator(".version-2 .light span").count(), 36);
        assert.equal(
          await page.locator(".version-2 .shutter section div").count(),
          20,
        );
        assert.equal(
          await page
            .locator(".version-2 .light span")
            .first()
            .evaluate((e) => e.getAnimations()[0].effect.getTiming().delay),
          6000,
        );
      }
    }
    for (const mode of [
      "full",
      "effects-123",
      "viewfinder",
      "v2-beam",
      "v3-box",
      "v4-quad",
      "v5-paint",
      "v6-split",
      "shutter",
      "radial-btn",
      "stitched",
    ]) {
      await page.locator('[data-mode-id="' + mode + '"]').click();
      await save(mode);
    }
    await page.getByText("组件源码", { exact: true }).click();
    assert((await active.innerText()).includes("function StitchedFrame"));
    await page.goto(new URL("/?guide=plans", page.url()).href);
    await page.getByRole("button", {name: "选择 Plus"}).click({timeout: 5000});
    assert.match(await page.getByRole("status").innerText(), /已选择 Plus/);
    await page.getByText("浅色预览").click();
    assert.equal(await page.locator("main").getAttribute("data-mode"), "light");
    for (const width of [320,390,768,1440]) {
      await page.setViewportSize({width,height:800});
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    }
    await require("./check-clarity.cjs")(page);
    assert.deepEqual(errors, []);
    fs.writeFileSync(
      tmp + "/tsconfig.json",
      JSON.stringify({
        extends: "../tsconfig.json",
        include: ["*.tsx"],
        compilerOptions: { types: ["vite/client"] },
      }),
    );
    execFileSync("node_modules/.bin/tsc", ["-p", tmp], { stdio: "inherit" });
    console.log(
      "Checked 17 exact/layer demos and 11 motion examples against built declarations.",
    );
  } finally {
    await browser?.close();
    await server.close();
    fs.rmSync(tmp, { recursive: true, force: true });
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
