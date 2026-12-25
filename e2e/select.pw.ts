import { expect, test, type Page } from "@playwright/test";
import { BUSINESSES } from "../lib/dash";

/*
 * The rules every Autocomplete and DateTimeField must keep:
 * opening never moves the page, the arrow stays inside the box, the list is drawn on top and in full
 * (also inside a dialog), no text gets highlighted, and typing replaces the value instead of appending.
 */

/** Positions of everything on the page except the floating layer and icons (the arrow turns when open). */
const layout = (page: Page, scope: string) => page.evaluate((scope) =>
  [...document.querySelectorAll(`${scope} *:not(svg):not(svg *)`)]
    // The floating menu at the bottom of phones hides while scrolling: it is not part of the page flow.
    .filter((el) => !el.closest("[data-floating], [role=status], [role=tooltip]") && !(el.closest("nav") && getComputedStyle(el.closest("nav")!).position === "fixed"))
    .map((el) => { const r = el.getBoundingClientRect(); return `${el.tagName} ${Math.round(r.x + scrollX)},${Math.round(r.y + scrollY)} ${Math.round(r.width)}x${Math.round(r.height)}`; }), scope);

/** Waits for entrance animations, fonts and late images to finish before the "before" picture is taken. */
async function settled(page: Page, scope: string) {
  let last = await layout(page, scope);
  for (let i = 0; i < 20; i++) {
    await page.waitForTimeout(250);
    const now = await layout(page, scope);
    if (JSON.stringify(now) === JSON.stringify(last)) return now;
    last = now;
  }
  return last;
}

async function onTop(page: Page, name: string) {
  const panel = page.locator("[data-floating]");
  await expect(panel, name).toBeVisible();
  const wrong = await panel.evaluate((el) => {
    const r = el.getBoundingClientRect();
    const out: string[] = [];
    if (r.left < 0 || r.top < 0 || r.right > innerWidth + 0.5 || r.bottom > innerHeight + 0.5) out.push(`outside the screen ${r.left},${r.top},${r.right},${r.bottom}`);
    if (r.height < 40) out.push(`too short ${r.height}`);
    for (const [x, y] of [[r.left + 8, r.top + 8], [r.right - 8, r.top + 8], [r.left + 8, r.bottom - 8], [r.right - 8, r.bottom - 8], [r.left + r.width / 2, r.top + r.height / 2]]) {
      const hit = document.elementFromPoint(x, y);
      if (!hit || !el.contains(hit)) out.push(`covered at ${Math.round(x)},${Math.round(y)} by ${hit?.tagName}`);
    }
    return out;
  });
  expect(wrong, name).toEqual([]);
}

const selected = (page: Page) => page.evaluate(() => {
  const el = document.activeElement as HTMLInputElement;
  return (window.getSelection()?.toString() ?? "") + el.value?.slice(el.selectionStart ?? 0, el.selectionEnd ?? 0);
});

/** Checks every visible control inside `scope` and returns how many there were. */
async function checkAll(page: Page, scope: string, where: string) {
  const controls = page.locator(`${scope} [role=combobox], ${scope} [data-date-trigger]`).filter({ visible: true });
  const total = await controls.count();
  for (let i = 0; i < total; i++) {
    const control = controls.nth(i);
    const combo = (await control.getAttribute("role")) === "combobox";
    const name = `${where} #${i} ${combo ? "autocomplete" : "date"}`;
    await control.evaluate((el) => { (document.activeElement as HTMLElement | null)?.blur(); el.scrollIntoView({ block: "center" }); });
    const value = combo ? await control.inputValue() : await control.innerText();
    const before = await settled(page, scope);
    await control.click();
    await onTop(page, name);
    expect(await layout(page, scope), `${name}: opening moved the page`).toEqual(before);
    expect(await selected(page), `${name}: text is highlighted`).toBe("");
    if (combo) {
      const arrowInside = await control.evaluate((input) => {
        const box = input.getBoundingClientRect();
        const arrow = input.nextElementSibling!.getBoundingClientRect();
        return arrow.left >= box.left && arrow.right <= box.right && arrow.top >= box.top - 1 && arrow.bottom <= box.bottom + 1;
      });
      expect(arrowInside, `${name}: arrow left the box`).toBe(true);
      await page.keyboard.type("zq");
      await expect(control, `${name}: typing must replace the value`).toHaveValue("zq");
      await onTop(page, name);
      await page.keyboard.press("Backspace");
      await page.keyboard.press("Backspace");
      if (value) await expect(control, `${name}: erasing everything shows the current value as the hint`).toHaveAttribute("placeholder", value);
    }
    await page.keyboard.press("Escape");
    await expect(page.locator("[data-floating]"), name).toHaveCount(0);
    if (combo) {
      await expect(control, `${name}: Escape must keep the value`).toHaveValue(value);
      // Still focused and closed: the next key starts a fresh search.
      await page.keyboard.type("z");
      await expect(control, `${name}: typing after closing must replace`).toHaveValue("z");
      await page.keyboard.press("Escape");
      // The list fades out: let it go before the next control is opened.
      await expect(page.locator("[data-floating]"), name).toHaveCount(0);
    } else expect(await control.innerText()).toBe(value);
  }
  return total;
}

for (const [site, business] of Object.entries(BUSINESSES)) {
  test(`${site}: landing page has no native select and its fields behave`, async ({ page }) => {
    await page.goto(`th/${site}/`);
    await expect(page.locator("select")).toHaveCount(0);
    await checkAll(page, "body", `${site} landing`);
  });

  test(`${site}: every dashboard screen and form`, async ({ page }) => {
    let found = 0;
    for (const id of ["overview", "utils", ...business.modules.map((m) => m.id)]) {
      await page.goto(`th/${site}/dashboard/?m=${id}`);
      await expect(page.locator("main")).toBeVisible();
      await expect(page.locator("select")).toHaveCount(0);
      found += await checkAll(page, "body", `${site}/${id}`);
      const add = page.locator("[data-add]").first();
      if (await add.isVisible()) {
        await add.click();
        await expect(page.locator("dialog[open]")).toBeVisible();
        found += await checkAll(page, "dialog[open]", `${site}/${id} dialog`);
        await expect(page.locator("dialog[open]"), "Escape closed only the list, not the dialog").toBeVisible();
      }
    }
    expect(found).toBeGreaterThan(5);
  });
}

test("keyboard: arrows and Enter pick, Delete keeps the value, the choice is announced", async ({ page }) => {
  await page.goto("th/industrial/dashboard/?m=documents");
  const box = page.getByRole("combobox").last();
  const first = await box.inputValue();
  await box.focus();
  await expect(box).toHaveAttribute("aria-expanded", "true");
  await expect(page.getByRole("option", { selected: true })).toHaveText(first);
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await expect(box).toHaveAttribute("aria-expanded", "false");
  const next = await box.inputValue();
  expect(next).not.toBe(first);
  await page.keyboard.press("Backspace");
  await expect(box).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Tab");
  await expect(box).toHaveValue(next);
  await expect(page.locator("[data-floating]")).toHaveCount(0);
});
