# Visací reklamy

Všechny reklamy se definují v `assets/ads/ads.config.js` (pole `window.ADS`).
Novou reklamu přidáš zkopírováním objektu a úpravou polí:
`id, url, eyebrow, title (povoleno <em>), text, perks[], cta, badge, theme (hex), logo, placement ("hang-right"/"hang-left"), delay, active`.

Prompt příklad: „Přidej do ads.config.js reklamu pro XY, url …, barva #…, umístění vlevo."

- Odkazy automaticky dostanou UTM (`utm_source=<doména>&utm_medium=hanging_ad&utm_campaign=<id>`).
- Události `ad_impression / ad_engage / ad_click / ad_close` se posílají do `dataLayer` / `gtag`, pokud existují.
- Najetí na reklamu pozastaví přesměrování (event `ad:engage`).
- Zavření reklamy si pamatuje relace prohlížeče.
