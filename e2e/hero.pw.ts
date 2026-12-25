import { expect, test } from "@playwright/test";
import { LANGS } from "../lib/i18n";
import { SITES } from "../lib/sites";

test.use({ contextOptions: { reducedMotion: "reduce" } });

/* Hero text stays readable (4.5:1) over the backdrop picture, at the worst pixel behind each line. */
for (const lang of LANGS) {
  for (const site of SITES) {
    test(`${lang}/${site.id}: hero text contrast over the backdrop`, async ({ page }) => {
      await page.goto(`${lang}/${site.id}/`);
      const hero = page.locator("section", { has: page.locator("[data-hero-backdrop]") });
      await expect(hero.locator("[data-hero-backdrop] img")).toHaveAttribute("alt", "");
      await page.addStyleTag({ content: "*{animation:none!important;transition:none!important}" });
      await page.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].filter((i) => i.loading !== "lazy").map((i) => i.decode().catch(() => {}))); });

      // Every line of text in the hero, with its colour, measured in section coordinates.
      const lines = await hero.evaluate((el) => {
        const origin = el.getBoundingClientRect();
        const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
        const out: { text: string; color: string; x: number; y: number; w: number; h: number }[] = [];
        for (let node = walk.nextNode(); node; node = walk.nextNode()) {
          const parent = node.parentElement!;
          if (!node.textContent!.trim() || !parent.checkVisibility() || parent.closest("[data-hero3d]")) continue;
          const range = document.createRange();
          range.selectNodeContents(node);
          for (const r of range.getClientRects()) out.push({ text: node.textContent!.trim().slice(0, 40), color: getComputedStyle(parent).color, x: r.left - origin.left, y: r.top - origin.top, w: r.width, h: r.height });
        }
        return out;
      });
      expect(lines.length).toBeGreaterThan(3);

      const hide = await page.addStyleTag({ content: "*{color:transparent!important;-webkit-text-fill-color:transparent!important;text-shadow:none!important;caret-color:transparent!important} header{visibility:hidden!important}" });
      const shot = (await hero.screenshot({ scale: "css" })).toString("base64");
      await hide.evaluate((el) => (el as Element).remove());

      const weak = await page.evaluate(async ({ shot, lines }) => {
        const img = new Image();
        img.src = `data:image/png;base64,${shot}`;
        await img.decode();
        const canvas = Object.assign(document.createElement("canvas"), { width: img.width, height: img.height });
        const ctx = canvas.getContext("2d", { willReadFrequently: true })!;
        ctx.drawImage(img, 0, 0);
        const probe = Object.assign(document.createElement("canvas"), { width: 1, height: 1 }).getContext("2d", { willReadFrequently: true })!;
        const lum = (c: ArrayLike<number>) => [0, 1, 2].reduce((sum, i) => { const v = c[i] / 255; return sum + [0.2126, 0.7152, 0.0722][i] * (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); }, 0);
        return lines.flatMap(({ text, color, x, y, w, h }) => {
          probe.clearRect(0, 0, 1, 1);
          probe.fillStyle = color;
          probe.fillRect(0, 0, 1, 1);
          const [r, g, b, a] = probe.getImageData(0, 0, 1, 1).data;
          const data = ctx.getImageData(Math.max(0, x), Math.max(0, y), Math.max(1, Math.min(w, img.width - x)), Math.max(1, Math.min(h, img.height - y))).data;
          let worst = 21;
          for (let i = 0; i < data.length; i += 16) {
            const bg = [data[i], data[i + 1], data[i + 2]];
            const fg = [r, g, b].map((v, k) => (v * a) / 255 + bg[k] * (1 - a / 255));
            const [hi, lo] = [lum(fg), lum(bg)].sort((p, q) => q - p);
            worst = Math.min(worst, (hi + 0.05) / (lo + 0.05));
          }
          return worst < 4.5 ? [`${text}: ${worst.toFixed(2)}`] : [];
        });
      }, { shot, lines });
      expect(weak).toEqual([]);
    });
  }
}
