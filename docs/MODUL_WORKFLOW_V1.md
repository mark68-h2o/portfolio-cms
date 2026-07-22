# Moduł „Mój sposób pracy” — wersja 1

## Zakres

Moduł prezentuje siedem etapów:

1. Problem
2. Analiza
3. Modelowanie
4. Architektura rozwiązania
5. Wdrożenie
6. Weryfikacja
7. Doskonalenie

Po najechaniu lub kliknięciu pojawia się krótka lista czynności.

## Edycja treści

Plik:

`components/workflow/workflow.md`

## Parametry

- `position.overlap_previous` — stopień nachodzenia modułu na poprzedni element.
- `position.max_width` — maksymalna szerokość paska.
- `steps` — kolejność i treść etapów.

## Integracja

Patch nadpisuje wyłącznie:

- `index.html`
- `js/main.js`

i dodaje folder:

- `components/workflow/`
