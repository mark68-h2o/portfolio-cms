# Moduł Explorer portfolio — wersja 1

## Zakres

Moduł rozwija istniejący panel wyszukiwarki.

Prawa kolumna zawiera publiczny explorer:

- Projekty
- Kompetencje
- Technologie
- Branże
- Efekty
- Dokumenty

Każda gałąź:

- pokazuje liczbę elementów,
- może być rozwijana i zwijana,
- prowadzi bezpośrednio do projektu lub filtrowanej listy.

## Bezpieczeństwo prezentacji

Explorer nie pokazuje:

- nazw plików Markdown,
- folderów technicznych,
- kodu JavaScript i CSS,
- konfiguracji,
- plików roboczych,
- projektów z `published: false`.

## Wyszukiwarka

Lewa część panelu obsługuje:

- wyszukiwanie tekstowe,
- przełączanie na listy kompetencji, technologii, branż, efektów, dokumentów i ról,
- liczbę projektów powiązanych z każdym elementem.

## Pliki

- `components/search-panel/search-panel.md`
- `components/search-panel/search-panel.css`
- `components/search-panel/search-panel.js`
