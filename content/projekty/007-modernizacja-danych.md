---
id: "007"
title: "Reverse engineering zamkniętego systemu danych"
short_title: "Modernizacja architektury danych"
subtitle: "Migracja DBISAM do SQLite i Neo4j oraz rekonstrukcja relacji"
year: "2025–2026"
status: "in_progress"
portfolio_rating: "★★★★★"
client: "Projekt badawczo-analityczny"
industries:
  - "ai"
  - "bazy_danych"
  - "it"
  - "analityka_badawcza"
roles:
  - "badacz"
  - "analityk_systemowy"
  - "projektant_architektury"
  - "koordynator"
competencies:
  - "reverse_engineering"
  - "modelowanie_systemow"
  - "architektura_rozwiazan"
  - "analiza_danych"
  - "modelowanie_danych"
  - "koordynacja_projektow"
  - "ai_assisted_analysis"
technologies:
  - "dbisam"
  - "sqlite"
  - "neo4j"
  - "sql"
  - "python"
  - "powershell"
  - "ai"
effects:
  - "integracja_danych"
  - "migracja_danych"
  - "zwiekszenie_przejrzystosci"
  - "model_do_dalszego_rozwoju"
document_types:
  - "model_danych"
  - "kod"
  - "raport"
  - "analiza"
related_projects:
  - "003"
  - "008"
published: true
---

# Reverse engineering zamkniętego systemu danych

## Krótkie podsumowanie

Projekt badawczo-analityczny dotyczący odtworzenia struktury danych zamkniętej aplikacji wykorzystującej bazę DBISAM. Celem jest przeniesienie danych do nowocześniejszej architektury, umożliwiającej tworzenie własnych raportów, analiz relacyjnych i grafowych.

## Problem

System przechowuje dane w wielu tabelach o nieudokumentowanych zależnościach. Część danych występuje w plikach binarnych lub polach BLOB, a znaczenie kluczy i odwołań trzeba rekonstruować na podstawie struktury tabel, eksportów i działania programu.

## Moja rola

Pełnię rolę autora i koordynatora projektu. Odpowiadam za:

- formułowanie hipotez dotyczących znaczenia danych,
- wybór kolejnych kierunków analizy,
- weryfikowanie relacji pomiędzy tabelami,
- projekt modelu docelowego,
- kontrolę zgodności wyników z interfejsem źródłowego programu,
- kierowanie pracami wykonywanymi przy współudziale AI.

Kod Python, PowerShell, SQL i Cypher powstaje przy wsparciu AI; moja rola koncentruje się na analizie, projektowaniu, testowaniu i ocenie wyników.

## Rozwiązanie

Projekt obejmuje:

- eksport tabel DBISAM,
- konwersję danych do CSV, SQLite i formatów pośrednich,
- identyfikowanie kluczy i relacji,
- budowę modelu danych w Neo4j,
- łączenie danych pacjentów, badań, wyników i słowników,
- projekt zapytań tworzących pełny rekord badanego obiektu,
- analizę plików eksportowych i danych widmowych,
- weryfikację wyników na podstawie programu źródłowego.

## Efekty

Dotychczas uzyskano rozpoznanie znacznej części architektury, zaimportowano wiele tabel do SQLite i Neo4j oraz zbudowano podstawy grafowego modelu danych. Projekt tworzy możliwość prowadzenia analiz, które nie były dostępne w oryginalnej aplikacji.

## Dokumentacja

- schematy relacji,
- zapytania SQL i Cypher,
- skrypty eksportujące,
- raporty z testów,
- zestawienia CSV,
- notatki badawcze i analizy plików.
