import { expect, test } from "@playwright/test";
import { KITS } from "./pages";

/**
 * 0.18 in a real browser: AccountSwitcher's ⌘⇧A only answers on a switcher that can be seen
 * (MailWorkspace hides its folders pane on phones), its trigger's name, and FileBrowser's own
 * actions as link items in the "…" menu.
 */
test.use({
  baseURL: `http://localhost:${process.env.E2E_DOCS_PORT ?? 4174}`,
  reducedMotion: "reduce",
});

for (const kit of KITS) {
  test(`AccountSwitcher's shortcut opens the shown switcher in ${kit}`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(`/${kit}/components/MailWorkspace/`);
    const trigger = page.getByRole("button", {
      name: "Mailbox: support@northwind.de, northwind.de",
    });
    await expect(trigger).toBeVisible();
    await page.locator("body").press("ControlOrMeta+Shift+A");
    await expect(page.getByRole("combobox", { name: "Find an address" })).toBeFocused();
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
  });

  test(`AccountSwitcher's shortcut leaves a hidden switcher shut in ${kit}`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 900 });
    await page.goto(`/${kit}/components/MailWorkspace/`);
    const trigger = page.getByRole("button", {
      name: "Mailbox: support@northwind.de, northwind.de",
      includeHidden: true,
    });
    await expect(trigger).toBeHidden();
    await page.locator("body").press("ControlOrMeta+Shift+A");
    await page.waitForTimeout(200);
    await expect(page.getByRole("combobox", { name: "Find an address" })).toHaveCount(0);
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  });

  test(`FileBrowser's own action is a link in the item menu in ${kit}`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(`/${kit}/components/FileBrowser/`);
    await page
      .getByRole("button", { name: /^Actions for / })
      .first()
      .click();
    const link = page.getByRole("menuitem", { name: "Open in the provider" });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute("href", /^https:\/\/drive\.example\.com\//);
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", "noopener noreferrer");
    // looks like the other items: no underline
    expect(await link.evaluate((a) => getComputedStyle(a).textDecorationLine)).toBe("none");
  });
}
