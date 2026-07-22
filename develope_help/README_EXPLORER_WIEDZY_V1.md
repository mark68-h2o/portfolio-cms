# Patch: Explorer wiedzy V1

## Instalacja

1. Zatrzymaj serwer przez `Ctrl+C`.
2. Zrób kopię obecnego folderu `www1`.
3. Rozpakuj paczkę do `www1`.
4. Zezwól na nadpisanie:
   - `index.html`
   - `components/content-view/content-view.js`
   - `components/top-menu/top-menu.md`
   - `components/tiles/tiles.md`
5. Uruchom `START_PORTFOLIO.cmd`.
6. Wykonaj `Ctrl+F5`.

## Adres

`#/explorer`

## Zachowanie

- bez otwartej treści explorer zajmuje całą szerokość,
- po wyborze projektu zwęża się do 1/3,
- pełna treść projektu pojawia się po prawej,
- zamknięcie treści przywraca pełną szerokość i zachowuje otwartą ścieżkę,
- na telefonie treść zajmuje cały ekran,
- przycisk `⌕ Explorer` wraca do drzewa.

## Ważne

Moduł działa równolegle do starych elementów strony głównej. Po testach zdecydujemy, które stare moduły wyłączyć.
