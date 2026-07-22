# Patch mobilnego Explorera

To jest poprawka częściowa. Nie należy wymieniać całego folderu `www1`.

Skopiuj folder `www1` z tej paczki na istniejący folder strony i zaakceptuj podmianę wyłącznie dwóch plików:

- `components/knowledge-explorer/knowledge-explorer.js`
- `components/knowledge-explorer/knowledge-explorer.css`

Poprawka:

- pozostawia drzewo Explorera widoczne na telefonie,
- pokazuje treść w dolnej części ekranu,
- pozostawia osobne przewijanie drzewa i treści,
- utrzymuje belkę „⌕ Explorer — pokaż wybraną pozycję” podczas przewijania treści,
- po naciśnięciu belki przewija drzewo do aktualnie aktywnej pozycji i chwilowo ją podświetla.

Po skopiowaniu plików uruchom stronę ponownie i użyj `Ctrl+F5` na komputerze. Na telefonie zamknij kartę strony i otwórz ją ponownie albo wyczyść pamięć podręczną dla tej strony.
