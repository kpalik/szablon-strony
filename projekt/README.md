# Strona projektu

Jedna strona o projekcie, produkcie albo wydarzeniu: najważniejsze cechy, aktualności, pytania i odpowiedzi. Astro na Cloudflare, z opisem treści dla [CMS-a](https://cms.palik.app) w `.cms/site.yml`.

- `src/strona.json`: nazwa, opis i kontakt
- `src/content/`: treści
- `src/styl.css`: kolory i wygląd
- `.cms/o-stronie.md`: cel strony i odbiorcy, dla asystenta AI

Na komputerze: `npm install`, potem `npm run dev`. Przed wysłaniem zmian: `npm run build`.
