/* ============================================================
   KONFIGURACE REKLAM – přidání nové reklamy = nový objekt v poli.
   placement: "hang-right" | "hang-left"   (visačka na provázku)
   theme: barva akcentu reklamy (hex)
   Pořadí = priorita. Na mobilu se zobrazí jen první aktivní.
   ============================================================ */
window.ADS = [
  {
    id: "weblevne",
    active: true,
    placement: "hang-right",
    delay: 2200,                       // ms po načtení stránky
    url: "https://weblevne.geodrona.cz/",
    eyebrow: "Partner · Weblevne",
    title: "Web, který<br><em>prodává</em>. Levně.",
    text: "Rychlý moderní web na míru – s SEO, na mobilu i s doménou. Bez agenturních cen.",
    perks: ["Hotovo za dny", "SEO v ceně", "Bez starostí"],
    cta: "Chci taky takový web",
    badge: "Doporučujeme",
    theme: "#f0cf86",
    logo: "W"
  }
];
