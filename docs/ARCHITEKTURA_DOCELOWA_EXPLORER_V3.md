# Explorer wiedzy v3

Pliki sterujące:

- `config/explorer.md` — struktura drzewa i źródła treści
- `config/menu.md` — górne menu
- `config/layout.md` — położenie i wymiary
- `config/theme.md` — przezroczystości
- `config/viewer.md` — przyszły podgląd dokumentów

## Edycja relacji

Pierwszy poziom drzewa zmieniasz w `config/explorer.md`.

Relacje projektów pozostają obecnie w metadanych plików projektów:

- `competencies`
- `technologies`
- `industries`
- `effects`
- `documents`

## Dokumenty

W pliku projektu dodaj:

```yaml
documents:
  - title: "Raport KPI"
    type: "pdf"
    preview: "documents/009/raport-preview.pdf"
    published: true
```

W gałęzi Dokumenty pojawią się tylko projekty mające publiczne pliki.
