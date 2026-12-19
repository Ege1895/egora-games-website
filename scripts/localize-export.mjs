import { copyFile, readFile, writeFile } from "node:fs/promises";

// GitHub Pages serves trailing-slash URLs from directory index files.
const root = "out/games/keepers-of-light";
for (const topic of ["support", "privacy-policy", "account-deletion"]) {
  for (const lang of ["en", "tr"]) {
    const path = `${root}/${topic}/${lang}`;
    const html = await readFile(`${path}.html`, "utf8");
    const localized = lang === "tr" ? html.replace(/<html lang="en"/, '<html lang="tr"') : html;
    await writeFile(`${path}.html`, localized);
    await writeFile(`${path}/index.html`, localized);
  }
}
await copyFile("out/games/keepers-of-light.html", `${root}/index.html`);
