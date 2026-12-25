import { expect, test } from "@playwright/test";
import { LANGS } from "../lib/i18n";
import { SITES } from "../lib/sites";

/* One navbar per page, on one row, nothing cut off; a tap never freezes the page. */
for (const lang of LANGS) {
  for (const site of SITES) {
    test(`${lang}/${site.id}: every page has one single-row navbar`, async ({ page, viewport }) => {
      for (const p of site.pages) {
        const where = `${lang}/${site.id}/${p}`;
        await page.goto(`${where}${p ? "/" : ""}`);
        const header = page.locator("header").filter({ visible: true }).first();
        await expect(header, where).toBeVisible();
        const wrong = await header.evaluate((el) => {
          const out: string[] = [];
          const box = el.getBoundingClientRect();
          if (box.height > 70) out.push(`taller than one row: ${box.height}`);
          if (document.documentElement.scrollWidth > innerWidth) out.push("page scrolls sideways");
          const name = el.querySelector("a span")!;
          if (name.scrollHeight - name.clientHeight > 8 || name.scrollWidth > name.clientWidth + 1) out.push("name is cut off");
          for (const item of el.querySelectorAll("a, button, summary")) {
            const r = item.getBoundingClientRect();
            if (!r.width || !item.checkVisibility()) continue;
            if (r.left < 0 || r.right > innerWidth || r.top < box.top || r.bottom > box.bottom + 1) out.push(`outside the bar: ${item.getAttribute("aria-label") ?? item.textContent}`);
          }
          return out;
        });
        expect(wrong, where).toEqual([]);
        await expect(header.locator('a[href*="/dashboard/"]'), where).toBeVisible();
        if (p || site.pages.length > 1) {
          if (viewport!.width < 1000) {
            await header.locator("button[aria-expanded]").click();
            await expect(page.locator("nav").filter({ has: page.locator("button") }).last(), where).toBeVisible();
            await page.keyboard.press("Escape");
          } else await expect(header.locator("nav a"), where).toHaveCount(site.pages.length);
        }
        // A tap once froze pages whose navbar re-rendered forever.
        await page.mouse.click(5, viewport!.height - 5);
        expect(await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => done(true))))).toBe(true);
      }
    });
  }
}
