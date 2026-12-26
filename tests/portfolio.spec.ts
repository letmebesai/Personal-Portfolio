import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
for (const width of [390, 768, 1280, 1920])
  test("portfolio " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 850 });
    await page.emulateMedia({ colorScheme: "dark", reducedMotion: "reduce" });
    await page.goto("/Personal-Portfolio/");
    await expect(page.locator("html")).toHaveClass(/dark/);
    expect((await page.locator("h1").boundingBox())!.y).toBeLessThan(240);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
    await page.screenshot({ path: "test-results/home" + width + ".png" });
    await page.getByTitle("Switch color theme").click();
    await expect(page.locator("html")).toHaveClass(/light/);
    await page.keyboard.press("Control+k");
    await expect(page.locator("dialog")).toBeVisible();
    await page.keyboard.press("Escape");
    await page.getByRole("button", { name: "Data", exact: true }).click();
    await page.getByRole("searchbox").fill("mysql");
    await expect(page.locator(".projects article")).toHaveCount(1);
    expect(
      await page
        .locator("form")
        .evaluate((f) => (f as HTMLFormElement).checkValidity()),
    ).toBe(false);
    if (width === 1280) {
      const issues = (
        await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze()
      ).violations;
      expect(issues.map((i) => [i.id, i.nodes[0].target])).toEqual([]);
    }
    await page.getByRole("link", { name: "European Soccer Warehouse" }).click();
    await expect(page.locator("h1")).toContainText("European");
  });
