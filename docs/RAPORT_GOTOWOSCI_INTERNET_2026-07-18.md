# Raport gotowości do publikacji — 18.07.2026

## Wynik

Kod strony i główne ścieżki zostały przygotowane do publikacji na hostingu statycznym, także w podkatalogu domeny. Ścieżki do obrazów i treści są względne.

## Poprawione elementy

- usunięto początkowe `/` ze ścieżek do obrazów i treści,
- nieistniejący `images/background/background-city.png` zastąpiono istniejącym `images/background/background.png`,
- linki na stronie startowej prowadzą teraz do tras `#/explorer?...`,
- dodano folder `images/contact`,
- dodano zastępcze obrazy `email.png` i `telefon.png`,
- strona Kontakt odwołuje się bezpośrednio do tych dwóch plików,
- renderer Markdown obsługuje obrazy w zapisie `![opis](ścieżka)`.

## Ważne: brakujące materiały projektowe w przekazanym ZIP-ie

Plik `data/project-files.json` zawiera 36 odwołań do dokumentów i obrazów projektowych, ale w przekazanym archiwum nie było odpowiadających im folderów, np.:

- `content/projekty/001-eurocolor/`,
- `content/projekty/002-eurolines/`,
- `content/projekty/003-srodowisko/`,
- `content/projekty/004-knor/`,
- `content/projekty/005-plastic-omnium/`,
- `content/projekty/006-komsta/`,
- `content/projekty/010-rakon/`.

Przed wysłaniem strony na OVH trzeba upewnić się, że te foldery i ich pliki znajdują się w lokalnym `www1/content/projekty/`. Następnie należy uruchomić `START_PORTFOLIO.cmd`, aby odtworzyć aktualny `data/project-files.json`.

Jeżeli folderów nie będzie na serwerze, nazwy dokumentów pojawią się w Explorerze, ale ich podgląd nie zadziała.

## PDF.js

Podgląd PDF korzysta obecnie z biblioteki pobieranej z CDN (`cdnjs.cloudflare.com`). Hosting musi mieć dostęp do Internetu po stronie przeglądarki użytkownika. Sama strona może być hostowana statycznie.

## Publikacja na OVH

Na hosting należy wysłać zawartość folderu `www1`, tak aby `index.html` znajdował się w katalogu głównym przypisanym domenie lub subdomenie. Pliki `START_PORTFOLIO.cmd` i `UPDATE_PROJECT_FILES.ps1` mogą pozostać lokalnie — serwer OVH ich nie uruchamia.
