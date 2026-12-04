import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { Script, runInNewContext } from "node:vm";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const scripts = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)];

assert.ok(html.includes('<html lang="es">'), "The document must declare its initial language.");
assert.ok(/<meta name="viewport"/i.test(html), "The viewport meta tag is missing.");
assert.ok(/<meta name="description" content="[^"]{40,300}"/i.test(html), "A useful SEO description is missing.");
assert.ok(html.includes("ZeroBarreras"), "The project brand is missing.");
assert.ok(scripts.length >= 2, "The main and evidence modules were expected.");

for (const [index, match] of scripts.entries()) {
  new Script(match[1], { filename: "index.html:inline-script-" + (index + 1) });
}

const firstScript = scripts[0][1];
const i18nMatch = firstScript.match(/const I18N\s*=\s*(\{[\s\S]*?\n\});/);
assert.ok(i18nMatch, "The translation dictionary could not be located.");
const translations = runInNewContext("(" + i18nMatch[1] + ")");
assert.ok(translations.es && translations.en, "Spanish and English translations are required.");

const translationKeys = new Set([
  ...[...html.matchAll(/\bdata-i18n=["']([^"']+)["']/g)].map(match => match[1]),
  ...[...firstScript.matchAll(/\bt\(["']([^"']+)["']\)/g)].map(match => match[1])
]);

for (const language of ["es", "en"]) {
  for (const key of translationKeys) {
    assert.ok(Object.hasOwn(translations[language], key), "Missing translation " + language + "." + key);
  }
}

const staticHtml = html.slice(0, html.indexOf("<script"));
const ids = [...staticHtml.matchAll(/\bid=["']([^"']+)["']/g)].map(match => match[1]);
assert.equal(new Set(ids).size, ids.length, "Duplicate static HTML identifiers were found.");
const idSet = new Set(ids);
const anchors = [...staticHtml.matchAll(/<a\b[^>]*href=["']#([^"']+)["']/gi)].map(match => match[1]);

for (const anchor of anchors) {
  assert.ok(idSet.has(anchor), "The internal link #" + anchor + " has no static target.");
}

const checklistMatch = firstScript.match(/const checklistData\s*=\s*(\[[\s\S]*?\n\]);/);
assert.ok(checklistMatch, "The review checklist could not be located.");
const checklist = runInNewContext("(" + checklistMatch[1] + ")");
const items = checklist.flatMap(group => group.items);
const itemIds = items.map(item => item.id);
assert.equal(itemIds.length, 20, "The number of checklist criteria changed; update behaviour and tests.");
assert.equal(new Set(itemIds).size, itemIds.length, "Duplicate checklist criterion identifiers were found.");

for (const item of items) {
  assert.ok(item.t.es && item.t.en && item.s.es && item.s.en, "A criterion is missing bilingual content: " + item.id);
}

assert.ok(firstScript.includes("CHECKLIST_TOTAL"), "The score must use the checklist count derived from the data.");
const unitsStart = firstScript.indexOf("function unitsText(text){");
const unitsEnd = firstScript.indexOf("\\nfunction renderPrinciples", unitsStart);
assert.ok(unitsStart >= 0 && unitsEnd > unitsStart, "The measurement conversion helper could not be located.");
const unitsFunction = firstScript.slice(unitsStart, unitsEnd).trim();

function convertUnits(language, units, value) {
  return runInNewContext(
    "(() => { const LANG = " + JSON.stringify(language) +
    "; const UNITS = " + JSON.stringify(units) +
    "; " + unitsFunction + "; return unitsText(" + JSON.stringify(value) + "); })()"
  );
}

assert.equal(convertUnits("es", "metric", "0,5 mm"), "0,5 mm");
assert.equal(convertUnits("es", "imperial", "0,5 mm"), "0.02 pulgadas");
assert.equal(convertUnits("es", "imperial", "1.300 mm"), "51.18 pulgadas");
assert.equal(convertUnits("en", "imperial", "0.5 mm"), "0.02 inches");
assert.equal(convertUnits("en", "imperial", "1,300 mm"), "51.18 inches");

assert.match(scripts[1][1], /async function importJSON\s*\(/, "The evidence JSON importer must remain asynchronous.");
assert.ok(html.includes('aria-pressed="false"'), "Presentation controls must expose their initial state.");

console.log("ZeroBarreras validation passed: " + scripts.length + " scripts, " + items.length + " criteria, ES/EN, links and IDs.");
