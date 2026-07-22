# PATCH Portfolio 1.0 RC1

## Typ aktualizacji

To jest **poprawka częściowa**. Nie wymieniaj całego folderu `www1`.

Skopiuj folder `www1` z paczki na istniejący folder i zaakceptuj scalanie oraz podmianę wskazanych plików.

## Zawartość

- mobilne menu typu hamburger,
- usunięcie niedziałającej wyszukiwarki z górnej belki,
- lokalna konfiguracja PDF.js,
- favicon utworzony z samego znaku logo MS, bez podpisu,
- podstawowe SEO, Open Graph i Twitter Card,
- manifest, robots.txt i sitemap.xml,
- kontroler brakujących plików.

## Ważne: PDF.js

Po skopiowaniu patcha uruchom jeden raz:

`INSTALL_PDFJS.cmd`

Skrypt pobierze oficjalną dystrybucję PDF.js 5.4.530 i zapisze bibliotekę w `vendor/pdfjs`.

## Domena

Pliki SEO są przygotowane dla:

`https://marekstrug.pl/portfolio/`

Jeżeli ostateczny adres będzie inny, zmień go w:

- `index.html`,
- `config/site.md`,
- `robots.txt`,
- `sitemap.xml`.

## Kontrola przed OVH

Uruchom:

`CHECK_PORTFOLIO.cmd`

Raport zostanie zapisany jako `PORTFOLIO_CHECK_REPORT.txt`.
