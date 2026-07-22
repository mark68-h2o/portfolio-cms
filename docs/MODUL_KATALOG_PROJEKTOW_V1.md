# Moduł „Katalog projektów” — wersja 1

## Funkcje

- pełna lista projektów,
- wyszukiwanie tekstowe,
- filtry:
  - branże,
  - kompetencje,
  - technologie,
  - efekty,
  - role,
  - dokumenty,
- obsługa linków z explorera,
- karty projektów,
- pełny widok projektu,
- projekty powiązane.

## Konfiguracja

`components/project-catalog/project-catalog.md`

## Integracja

Patch dodaje:

- `components/project-catalog/`

oraz nadpisuje:

- `components/content-view/content-view.js`
- `index.html`

Nie zmienia wcześniejszych modułów ani danych.
