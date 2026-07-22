# PATCH Portfolio 1.0 RC2 — poprawiony kontroler

## Instalacja

Skopiuj folder `www1` z tej paczki na istniejący folder `www1` i zaakceptuj podmianę dwóch plików:

- `CHECK_PORTFOLIO.ps1`
- `CHECK_PORTFOLIO.cmd`

Dodany zostanie także ten plik instrukcji.

Nie usuwaj swojego folderu strony i nie podmieniaj całego projektu.

## Uruchomienie

Kliknij dwukrotnie:

`CHECK_PORTFOLIO.cmd`

Raport zostanie zapisany jako:

`PORTFOLIO_CHECK_REPORT.txt`

## Co poprawiono

Kontroler nie traktuje już składni JavaScript, takiej jak `${item.href}`, ani samych słów `src:`, `url(` czy `enabled:` jako nazw plików.

Sprawdza tylko jawne, statyczne odwołania znalezione w:

- atrybutach HTML `src`, `href`, `poster`,
- `url(...)` w CSS,
- linkach i obrazach Markdown,
- wybranych polach YAML,
- jawnych polach ścieżek w JSON,
- plikach obowiązkowych, faviconie, lokalnym PDF.js i podstawowych metadanych SEO.

Zmiana serwera nie wpływa na działanie kontrolera. Docelowy adres domeny można ustalić później.
