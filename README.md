# "Hausnesia" - hausnes.github.io

Ein samlingsstad for prosjekta til `Jo Bjørnar Hausnes`, lærar ved `Amalie Skram VGS`.

Ei oversikt over nokre av prosjekta eg har jobba med opp gjennom åra.

Utvalte prosjekt som ligg i eigne repositories:
- https://github.com/hausnes/a-puzzle-a-day
- https://github.com/hausnes/er-det-trygt
- https://github.com/hausnes/musikkspelar-terminal
- https://github.com/hausnes/nordnes-sjobad
- https://github.com/hausnes/flip-7
- https://github.com/hausnes/kulturuke
- https://github.com/hausnes/fireplace
- https://github.com/hausnes/webutvikling
- https://github.com/hausnes/webkamera-filter
- https://github.com/hausnes/tjukkebollefeiten
- https://github.com/hausnes/bildehost
- https://github.com/hausnes/vent-paa-tur
- https://github.com/hausnes/raspberry-mm
- https://github.com/hausnes/matrix-terminal
- https://github.com/hausnes/kakeklikkar
- https://github.com/hausnes/norgerundt

## Bloggen

Bloggen ligg i `blogg/`. Sjå [verktoy/README.md](verktoy/README.md) for korleis du skriv nye innlegg.

## Slik oppdaterer du portfolioen

- **Prosjekt:** Alt innhald ligg i `prosjekt.js`. Legg til, fjern eller endre prosjekt der.
- **I søkelyset:** Endre `framheva` øvst i `prosjekt.js` til id-en til prosjektet du vil framheve.
- **Filter:** Filterknappane blir laga automatisk frå `taggar` på kvart prosjekt.
- **Skjermdumpar:** Køyr `sh verktoy/skjermdump.sh` frå rotmappa (krev Firefox). Prosjekt utan bilete får eit generert omslag.
- **Byggje:** Køyr `node verktoy/bygg-prosjekt.mjs` etter kvar endring i `prosjekt.js` (første gong: `cd verktoy && npm install`). Skriptet skriv prosjektkorta inn i `index.html` som vanleg HTML, slik at søkjemotorar og KI-verktøy som ikkje køyrer JavaScript ser prosjekta. Ikkje rediger det som står mellom `<!-- bygg:... -->`-markørane for hand.
- **Sitemap:** Legg nye prosjektsider under hausnes.no inn i `sitemap.xml`.
