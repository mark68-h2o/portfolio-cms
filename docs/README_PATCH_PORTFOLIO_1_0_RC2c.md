# PATCH Portfolio 1.0 RC2c — mobilny Explorer

## Zmiany
- na telefonie drzewo i treść przewijają się razem z całą stroną;
- drzewo rośnie zgodnie z liczbą rozwiniętych pozycji;
- wybór innej gałęzi zwija poprzednią do poziomu 0;
- aktywny label jest ustawiany pod górną belką;
- przycisk ma nazwę **Eksplorer – aktywna pozycja**;
- przycisk jest mały, jednoliniowy i ma kolor panelu Explorera;
- przycisk pojawia się dopiero po przewinięciu aktywnego labela ponad górną belkę;
- przycisk jest przypięty do ekranu i wraca do aktywnej pozycji;
- zachowano lokalną poprawkę ścieżek PDF.js.

## Gdzie zmienić napis przycisku
Plik:
`components/knowledge-explorer/knowledge-explorer.js`

Wyszukaj tekst:
`Eksplorer – aktywna pozycja`

i zastąp go własnym napisem.

## Instalacja
1. Skopiuj folder `www1` z paczki na istniejący folder strony.
2. Zaakceptuj podmianę dwóch plików w `components/knowledge-explorer`.
3. Uruchom `APPLY_CACHE_BUSTER_RC2c.cmd` — skrypt nie zastępuje `index.html`, tylko dopisuje wersję do czterech odwołań CSS/JS.
4. Wyślij zmienione pliki na serwer.
5. Na telefonie otwórz stronę z końcówką `?v=1.0.4`, np. `https://domena.pl/portfolio/?v=1.0.4`.

## Ważne
Nie kopiuj całego starego projektu. To jest mała paczka nakładkowa.
