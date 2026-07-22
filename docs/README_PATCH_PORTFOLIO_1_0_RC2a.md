# PATCH Portfolio 1.0 RC2a - poprawka kodowania

Podmien pliki:

- CHECK_PORTFOLIO.ps1
- CHECK_PORTFOLIO.cmd

Przyczyna bledu: Windows PowerShell 5.1 odczytal skrypt UTF-8 bez BOM jako inne kodowanie.
Nowa wersja skryptu zawiera wylacznie znaki ASCII i dziala niezaleznie od ustawien kodowania systemu.

Uruchom ponownie CHECK_PORTFOLIO.cmd.
