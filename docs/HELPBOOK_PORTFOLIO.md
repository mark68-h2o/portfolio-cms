# HELPBOOK PORTFOLIO — obsługa strony `www1`

## 1. Najważniejsza zasada

Opis projektu pozostaje w istniejącym pliku Markdown:

```text
content/projekty/001-eurocolor.md
```

Materiały projektu wkłada się do folderu o **dokładnie tej samej nazwie**, ale bez rozszerzenia `.md`:

```text
content/projekty/001-eurocolor/
```

Przykład:

```text
content/projekty/
├── 001-eurocolor.md
└── 001-eurocolor/
    ├── raport-koncowy.pdf
    ├── schemat-przeplywu.png
    └── prezentacja.mp4
```

Nie przenoś pliku `.md` do folderu projektu. Folder służy wyłącznie materiałom.

## 2. Uruchamianie strony

Uruchom:

```text
START_PORTFOLIO.cmd
```

Plik startowy wykonuje automatycznie dwie czynności:

1. uruchamia `UPDATE_PROJECT_FILES.ps1`, który tworzy aktualny indeks materiałów,
2. uruchamia lokalny serwer i otwiera stronę pod adresem `http://localhost:9999`.

Po dodaniu lub usunięciu materiału zamknij serwer, uruchom ponownie `START_PORTFOLIO.cmd`, a następnie użyj `Ctrl+F5`.

Indeks techniczny znajduje się w:

```text
data/project-files.json
```

Nie edytuj go ręcznie.

## 3. Dodawanie materiałów do projektu

1. Odszukaj plik projektu, np.:

```text
content/projekty/009-technika-it.md
```

2. Otwórz folder o tej samej nazwie:

```text
content/projekty/009-technika-it/
```

3. Wklej pliki.
4. Uruchom ponownie `START_PORTFOLIO.cmd`.
5. W Explorerze rozwiń projekt, a następnie gałąź **Pliki**.

Gałąź **Pliki** pojawia się tylko wtedy, gdy folder zawiera co najmniej jeden materiał.

### Obsługiwane podglądy

- PDF — podgląd w ramce,
- PNG, JPG, JPEG, WEBP, GIF, SVG, BMP — obraz,
- MP4, WEBM, OGG, OGV, MOV, M4V — odtwarzacz wideo,
- MP3, WAV, M4A, AAC, FLAC — odtwarzacz audio,
- TXT, MD, CSV, JSON, XML, LOG — podgląd tekstowy,
- DOCX, XLSX, PPTX i inne — karta pliku oraz otwarcie w nowym oknie.

### Nazwy plików

Zalecany zapis:

```text
raport-koncowy.pdf
schemat-integracji-danych.png
prezentacja-projektu.mp4
```

Stosuj małe litery, myślniki zamiast spacji i unikaj polskich znaków. System obsłuży również spacje i polskie znaki, ale prostsze nazwy są bezpieczniejsze przy publikacji w Internecie.

## 4. Edycja opisu projektu

Każdy projekt jest opisany w pliku `.md`, np.:

```text
content/projekty/001-eurocolor.md
```

Plik składa się z dwóch części:

1. YAML pomiędzy liniami `---`,
2. tekst Markdown poniżej drugiego `---`.

### Wzór YAML

```yaml
---
id: "001"
title: "Pełny tytuł projektu"
short_title: "Krótka nazwa"
subtitle: "Jednozdaniowy podtytuł"
year: "2000"
status: "published"
client: "Nazwa firmy"
industries:
  - "produkcja"
roles:
  - "analityk_procesow"
competencies:
  - "analiza_procesow"
  - "modelowanie_systemow"
technologies:
  - "excel"
effects:
  - "wzrost_wydajnosci"
document_types:
  - "raport"
published: true
---
```

### Treść Markdown

Treść najlepiej rozpoczynać od nagłówka drugiego poziomu:

```markdown
## Krótkie podsumowanie

Treść...

## Problem

Treść...
```

Nie trzeba ponownie wpisywać tytułu jako `# Tytuł`, ponieważ Viewer pokazuje `title` i `subtitle` z YAML. Explorer automatycznie usuwa pierwszy nagłówek `#`, gdy jest identyczny z polem `title`, więc obecne pliki nie muszą być natychmiast poprawiane.

## 5. Przypisywanie projektu do gałęzi Explorera

Relacje są tworzone z pól YAML projektu.

### Branże

```yaml
industries:
  - "automotive"
```

Projekt pojawi się w:

```text
Branże → Automotive → Nazwa projektu
```

### Kompetencje

```yaml
competencies:
  - "analiza_procesow"
  - "integracja_danych"
```

Projekt pojawi się pod każdą wskazaną kompetencją.

### Technologie

```yaml
technologies:
  - "mysql"
  - "excel"
```

Projekt pojawi się w gałęziach MySQL i Excel.

### Efekty

```yaml
effects:
  - "wzrost_sprzedazy"
  - "redukcja_kosztow"
```

Projekt pojawi się pod odpowiednimi efektami.

Wartości zapisuj małymi literami, bez polskich znaków, ze znakiem `_` zamiast spacji. Explorer zamienia je na czytelne etykiety.

## 6. Dodawanie nowego projektu

1. Skopiuj istniejący plik projektu i nadaj mu kolejną nazwę, np.:

```text
content/projekty/011-nowy-projekt.md
```

2. Zmień YAML oraz opis.
3. Dopisz ścieżkę do tablicy `projects` w:

```text
config/content-manifest.json
```

4. Utwórz folder materiałów:

```text
content/projekty/011-nowy-projekt/
```

5. Uruchom ponownie `START_PORTFOLIO.cmd`.

Nazwa folderu musi być identyczna z nazwą pliku `.md` bez rozszerzenia.

## 7. Edycja tekstów strony

### Hero i strona główna

Najważniejsze pliki:

```text
config/homepage.md
config/site.md
components/hero/hero.md
components/tiles/tiles.md
```

### Kafle

Treść i kolejność kafli edytuje się w:

```text
components/tiles/tiles.md
```

Pole `href` wskazuje otwieraną gałąź, np.:

```yaml
href: "#/explorer?root=projects"
```

Kafel pokazuje obecnie tylko licznik, np. `10 projektów`; drugi powtarzający się tytuł został usunięty.

### Kim jestem i Kontakt

```text
content/strony/01-kim-jestem.md
content/strony/05-kontakt.md
```

### Menu górne

```text
config/menu.md
```

### Struktura głównych gałęzi Explorera

```text
config/explorer.md
```

Zmieniając kolejność pozycji w `roots`, zmieniasz kolejność głównych gałęzi.

## 8. Design, przezroczystości i odległości

### Kolory i przezroczystości

```text
config/theme.md
```

Najważniejsze pola:

- `transparency.explorer` — przezroczystość lewego panelu,
- `transparency.content` — przezroczystość prawego panelu,
- `transparency.tile` — przezroczystość kafli,
- `transparency.active_path` — podświetlenie aktywnej ścieżki,
- `tree.inactive_opacity` — jasność nieaktywnych gałęzi,
- `tree.indent_px` — wcięcie kolejnych poziomów drzewa.

Wartości przezroczystości mieszczą się zwykle między `0` a `1`:

```yaml
explorer: 0.88
content: 0.96
tile: 0.92
```

Mniejsza wartość oznacza większą przezroczystość.

### Szerokość paneli i położenie kafli

```text
config/layout.md
```

Najważniejsze ustawienia:

- `navigation_width_with_content` — szerokość lewego panelu,
- `content_width` — szerokość prawego panelu,
- `tiles.bottom_offset` — odległość kafli od dolnej krawędzi.

### Szczegółowy CSS

```text
components/knowledge-explorer/knowledge-explorer.css
components/tiles/tiles.css
components/hero/hero.css
components/top-menu/top-menu.css
css/base.css
```

Oba panele Explorera mają własne, niezależne paski przewijania. Ich wysokość jest ograniczona do widocznej części ekranu.

## 9. Diagnostyka

### Projekt nie pojawia się

Sprawdź, czy ścieżka do pliku `.md` znajduje się w `config/content-manifest.json` oraz czy YAML zawiera:

```yaml
published: true
```

### Gałąź Pliki nie pojawia się

Sprawdź:

1. czy folder ma dokładnie taką samą nazwę jak plik `.md` bez rozszerzenia,
2. czy folder zawiera plik,
3. czy ponownie uruchomiono `START_PORTFOLIO.cmd`,
4. czy wykonano `Ctrl+F5`.

### Plik nie otwiera się

Sprawdź nazwę i rozszerzenie. Spróbuj użyć prostszej nazwy bez znaków specjalnych. Dla plików Office użyj odnośnika „Otwórz plik w nowym oknie”.

### Widać starą wersję strony

Użyj:

```text
Ctrl+F5
```

Jeżeli to nie pomaga, zamknij kartę, zatrzymaj serwer i uruchom ponownie `START_PORTFOLIO.cmd`.

### Błąd YAML

Najczęstsze przyczyny:

- brak wcięcia dwóch spacji przed elementem listy,
- brak dwukropka,
- niezamknięty cudzysłów,
- użycie tabulatorów zamiast spacji.

## 10. Kopia bezpieczeństwa

Przed większą zmianą skopiuj cały folder `www1` albo utwórz ZIP z datą, np.:

```text
www1_backup_2026-07-17.zip
```

Dzięki temu można szybko wrócić do działającej wersji.

---

## Chroniony podgląd PDF — wersja 1.0

PDF nie jest już otwierany w standardowym interfejsie przeglądarki. Każda strona jest renderowana jako osobny, mały obraz w elastycznej siatce.

Domyślną szerokość pojedynczej strony zmienia się w:

```text
config/viewer.md
```

Parametr:

```yaml
thumbnail_width: 220
```

Mniejsza wartość oznacza więcej stron w jednym rzędzie. Większa wartość oznacza mniej kolumn i większe rendery. Prawy panel zachowuje własny pionowy pasek przewijania.

W podglądzie wyłączono widoczne opcje pobierania, drukowania, otwierania w nowym oknie, powiększania PDF, menu prawego przycisku myszy, obrazu w obrazie i zdalnego odtwarzania. Nie stanowi to zabezpieczenia kryptograficznego — plik dostarczany przeglądarce może zostać odzyskany przez osobę korzystającą z narzędzi technicznych.

Biblioteka PDF.js jest pobierana podczas otwierania pierwszego PDF, dlatego chroniony podgląd PDF wymaga połączenia internetowego. Pozostała część portfolio nadal działa lokalnie.
