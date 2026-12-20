import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
for (const width of [320, 768, 1024, 1440]) {
  test("navigation and layout at " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 850 });
    await page.goto("/");
    if (width === 320) {
      await page.getByRole("button", { name: "Toggle navigation" }).click();
    }
    await page
      .getByRole("navigation", { name: "Main" })
      .getByText("Projects")
      .click();
    await expect(page).toHaveURL(/#projects$/);
    await expect
      .poll(() =>
        page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      )
      .toBe(true);
    for (const btn of await page
      .getByRole("button", { name: "View Details" })
      .all()) {
      await btn.click();
      await expect(page.getByRole("dialog")).toBeVisible();
      await page.keyboard.press("Escape");
      await expect(btn).toBeFocused();
    }
  });
}
test("contact, CV, accessible page and reduced motion", async ({
  page,
  request,
}) => {
  await page.goto("/");
  await expect(page.locator(".social a").first()).toHaveAttribute(
    "href",
    "https://github.com/nguonhour",
  );
  await expect(page.locator(".social a").last()).toHaveAttribute(
    "href",
    "https://www.linkedin.com/in/heng-nguonhour/",
  );
  expect(
    await page
      .locator("figure img")
      .evaluate((e) => getComputedStyle(e).animationName),
  ).toBe("none");
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  const download = page.waitForEvent("download");
  await page.getByText("Download CV").click();
  expect((await download).suggestedFilename()).toBe("Heng-Nguonhour-CV.pdf");
  expect(
    (await (await request.get("/Heng-Nguonhour-CV.pdf")).body())
      .subarray(0, 4)
      .toString(),
  ).toBe("%PDF");
});
