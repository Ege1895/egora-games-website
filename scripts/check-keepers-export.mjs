import assert from "node:assert/strict";
import { readFile, access } from "node:fs/promises";

const topics = ["support", "privacy-policy", "account-deletion"];
const base = "/games/keepers-of-light";
for (const topic of topics) {
  for (const lang of ["en", "tr"]) {
    const path = `${base}/${topic}/${lang}/`;
    const html = await readFile(`out${base}/${topic}/${lang}.html`, "utf8");
    assert.match(html, new RegExp(`<html lang="${lang}"`));
    assert.equal((html.match(/<h1[ >]/g) || []).length, 1, path);
    assert.match(html, /<title>.+\| Egora Games<\/title>/);
    assert.match(html, /name="description" content="[^"]+"/);
    assert.ok(html.includes(`rel="canonical" href="https://egoragames.com${path}"`));
    assert.ok(html.includes('mailto:egoragames@gmail.com'));
    for (const other of ["en", "tr"]) {
      assert.ok(html.includes(`${base}/${topic}/${other}`));
    }
    for (const related of topics) {
      assert.ok(html.includes(`${base}/${related}/${lang}`));
      await access(`out${base}/${related}/${lang}.html`);
    }
    console.log("OK", path);
  }
}
for (const topic of [...topics, "terms"]) {
  const html = await readFile(`out${base}/${topic}/index.html`, "utf8");
  assert.ok(html.includes(`rel="canonical" href="https://egoragames.com${base}/${topic}/en/"`));
  console.log("OK", `${base}/${topic}/`);
}
const games = await readFile("out/games.html", "utf8");
assert.ok(games.includes("Keepers Of Light") && games.includes(`href="${base}"`));
await access(`out${base}.html`);
console.log("OK games and detail");
