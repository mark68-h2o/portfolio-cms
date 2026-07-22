# Patch mobilnego Explorera v1.0.2

To jest poprawka częściowa. Nie wymieniaj całego folderu `www1`.

Skopiuj folder `www1` z tej paczki na istniejący folder strony i zaakceptuj podmianę tylko tych plików:

- `components/knowledge-explorer/knowledge-explorer.js`
- `components/knowledge-explorer/knowledge-explorer.css`
- `config/layout.md`

## Co zmieniono

- po otwarciu zawartości drzewo na telefonie pozostaje widoczne;
- minimalna wysokość zwiniętego drzewa jest konfigurowalna;
- dodano przycisk ze strzałką w nagłówku lewego panelu;
- przycisk „Explorer — pokaż wybraną pozycję” rozwija drzewo i ustawia je na aktywnym elemencie;
- zawartość aktualnie wybranego labela pozostaje poniżej;
- po wybraniu kolejnego labela drzewo wraca do ustawionej wysokości zwiniętej.

## Konfiguracja wysokości na telefonie

Plik:

`config/layout.md`

Parametry:

```yaml
mobile_collapsed_height: "300px"
mobile_expanded_height: "62dvh"
```

`mobile_collapsed_height` określa wysokość drzewa po otwarciu zawartości.

`mobile_expanded_height` określa wysokość drzewa po rozwinięciu przyciskiem.

Przykłady:

```yaml
mobile_collapsed_height: "360px"
mobile_expanded_height: "70dvh"
```

Po podmianie plików uruchom stronę ponownie i wyczyść pamięć podręczną przeglądarki.
