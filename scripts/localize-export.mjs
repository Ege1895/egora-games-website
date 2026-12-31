import { copyFile, readFile, writeFile } from "node:fs/promises";

// Keep existing store URLs available as directory indexes on GitHub Pages.
const pages = {
  "keepers-of-light": ["support", "privacy-policy", "account-deletion", "terms"],
  nublox: ["support", "privacy-policy"],
  "the-process": ["support", "privacy-policy"],
  egoractive: ["support", "privacy-policy"],
};
for (const [slug, topics] of Object.entries(pages)) {
  for (const topic of topics) {
    for (const lang of ["en", "tr"]) {
      const path = `out/games/${slug}/${topic}/${lang}`;
      const html = await readFile(`${path}.html`, "utf8");
      const localized = lang === "tr" ? html.replace(/<html lang="en"/, '<html lang="tr"') : html;
      await writeFile(`${path}.html`, localized);
      await writeFile(`${path}/index.html`, localized);
    }
  }
}
await copyFile("out/games/keepers-of-light.html", "out/games/keepers-of-light/index.html");

// The address without a language opens the English page, so a short link never ends in a 404.
for (const topic of pages["keepers-of-light"]) {
  const path = `out/games/keepers-of-light/${topic}`;
  await copyFile(`${path}/en.html`, `${path}/index.html`);
}
