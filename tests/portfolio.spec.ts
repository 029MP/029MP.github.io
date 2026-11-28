import { test, expect } from "@playwright/test";
for (const width of [375, 390, 768, 1024, 1440, 1920]) {
  test("layout and switch at " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
    await page.evaluate(() => document.fonts.ready);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    if (width < 1081) {
      await page.getByRole("button", { name: "منوی بخش‌ها" }).click();
      await expect(page.locator("#mobile-nav")).toBeVisible();
      await page.locator('#mobile-nav a[href="#projects"]').click();
    }
    await page.getByRole("button", { name: "Switch to English" }).click();
    await expect(page.locator("html")).toHaveAttribute("dir", "ltr");
    await page.goto("/");
    await expect(page).toHaveURL(/\/en\//);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
  });
}
test("shell and keyboard palette", async ({ page }) => {
  await page.goto("/en/");
  await page.keyboard.press("Control+k");
  const search = page.getByRole("textbox", { name: "Search commands" });
  await search.fill("term");
  await search.press("Enter");
  const input = page.getByRole("textbox", { name: "Terminal command" });
  await input.fill("neof");
  await input.press("Tab");
  await expect(input).toHaveValue("neofetch");
  await input.press("Enter");
  await expect(page.getByRole("log")).toContainText("MmDoo @ 029MP");
  await input.press("ArrowUp");
  await expect(input).toHaveValue("neofetch");
  await input.fill("clear");
  await input.press("Enter");
  await expect(page.getByRole("log")).toBeEmpty();
  await page.keyboard.press("Control+k");
  await search.fill("zzzz");
  await expect(page.getByRole("dialog")).toContainText("No matching");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
});
test("all projects refresh with localized metadata", async ({ page }) => {
  for (const lang of ["fa", "en"])
    for (const slug of [
      "tavalodto",
      "moon-star",
      "banmc",
      "jalali-analytics",
      "yuta-deployments",
    ]) {
      const path = "/" + lang + "/projects/" + slug + "/";
      expect((await page.goto(path))?.status()).toBe(200);
      await page.reload();
      await expect(page.locator(".casepage h1")).toBeVisible();
      await expect(page.locator("link[rel=canonical]")).toHaveAttribute(
        "href",
        "https://029mp.github.io" + path,
      );
    }
});
test("inspect topology, switch diagrams and trace requests", async ({
  page,
}) => {
  await page.goto("/en/#home");
  await page.getByRole("button", { name: "Docker", exact: true }).focus();
  await expect(page.locator("figcaption")).toContainText("Packaging");
  await page.goto("/en/#lab");
  await page.getByRole("button", { name: "Cloudflare edge" }).click();
  await page.getByRole("button", { name: "R2", exact: true }).click();
  await expect(page.locator(".labboard p")).toContainText("media as objects");
  await page.getByRole("button", { name: "Trace request" }).click();
  await expect(
    page.getByRole("button", { name: "Pause", exact: true }),
  ).toBeVisible();
});
test("cached GitHub and unavailable snapshot", async ({ page }) => {
  await page.goto("/en/#github");
  await expect(page.locator(".gitpanel")).toContainText("Public repositories");
  await page.route("**/data/github.json", (r) =>
    r.fulfill({ status: 503, body: "Unavailable" }),
  );
  await page.reload();
  await expect(page.locator(".gitpanel")).toContainText(
    "currently unavailable",
  );
});
