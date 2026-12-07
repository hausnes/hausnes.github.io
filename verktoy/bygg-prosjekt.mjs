// Skriv prosjektkorta frå prosjekt.js inn i index.html som vanleg HTML, slik at
// søkjemotorar og KI-verktøy (som ofte ikkje køyrer JavaScript) ser prosjekta.
//
//   cd verktoy && npm install   (første gong)
//   npm run bygg                (frå verktoy/), eller: node verktoy/bygg-prosjekt.mjs
//
// Skriptet køyrer prosjekt.js og index.js i ein simulert nettlesar, så korta blir
// nøyaktig like dei index.js lagar. Berre det som står mellom <!-- bygg:... -->-markørane
// i index.html blir endra. I nettlesaren teiknar index.js korta på nytt som før.

import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import vm from "node:vm";
import { parseHTML } from "linkedom";

const rot = join(dirname(fileURLToPath(import.meta.url)), "..");
const fil = (namn) => join(rot, namn);

const html = await readFile(fil("index.html"), "utf8");
const { window, document } = parseHTML(html);

const adresse = "https://www.hausnes.no/";
const kontekst = vm.createContext({
  window,
  document,
  location: new URL(adresse),
  history: { replaceState() {} },
  URL,
  URLSearchParams,
  console,
});

// `const PORTFOLIO` i prosjekt.js er synleg for index.js når dei køyrer i same skript
const kode = (await readFile(fil("prosjekt.js"), "utf8")) + "\n" + (await readFile(fil("index.js"), "utf8"));
vm.runInContext(kode, kontekst, { filename: "prosjekt.js+index.js" });

let ny = html;
for (const id of ["framheva-kort", "prosjektliste", "tal-treff"]) {
  ny = fyllInn(ny, id, document.getElementById(id).innerHTML.trim());
}

if (ny === html) {
  console.log("index.html er alt oppdatert.");
} else {
  await writeFile(fil("index.html"), ny);
  console.log("Oppdaterte prosjekta i index.html.");
}

function fyllInn(html, namn, innhald) {
  const mønster = new RegExp(`(<!-- bygg:${namn} -->)[\\s\\S]*?(<!-- /bygg:${namn} -->)`);
  if (!mønster.test(html)) throw new Error(`Fann ikkje <!-- bygg:${namn} --> i index.html`);
  return html.replace(mønster, (_, start, slutt) => `${start}\n${innhald}\n${slutt}`);
}
