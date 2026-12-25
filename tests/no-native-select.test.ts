import { expect, test } from "bun:test";
import { Glob } from "bun";

/** Every chooser must be the searchable Autocomplete (components/fields.tsx). */
test("no native select or datalist in the source", async () => {
  const hits: string[] = [];
  for (const dir of ["app", "components", "sites", "lib"]) {
    for await (const file of new Glob("**/*.tsx").scan(dir)) {
      if (/<(select|datalist)[\s/>]/.test(await Bun.file(`${dir}/${file}`).text())) hits.push(`${dir}/${file}`);
    }
  }
  expect(hits).toEqual([]);
});
