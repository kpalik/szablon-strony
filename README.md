# Szablon strony dla CMS-a

Prosta strona firmowa w Astro: strona główna, usługi, aktualności i podstrony. Działa na Cloudflare i od razu ma opis treści dla CMS-a (`.cms/site.yml`).

## Start

1. Kliknij **Deploy to Cloudflare**. Cloudflare skopiuje repozytorium na Twój GitHub i uruchomi stronę.
2. W Cloudflare włącz Settings → Builds → „Builds for Preview branches” i kliknij Save.
3. Zaloguj się na [cms.palik.app](https://cms.palik.app) i kliknij „Podłącz stronę”.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/kpalik/szablon-strony)

## Co gdzie jest

- `src/strona.json`: nazwa, hasło, e-mail i telefon
- `src/content/`: usługi, aktualności i podstrony
- `src/styl.css`: kolory i wygląd

## Na komputerze

`npm install`, potem `npm run dev`. Przed wysłaniem zmian: `npm run build`.
