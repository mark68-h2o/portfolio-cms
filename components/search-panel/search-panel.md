---
component: "search-panel"
visible: true
close_label: "Zamknij"
search:
  placeholder: "Szukaj tekstu, projektu, kompetencji lub technologii..."
filters:
  - id: "competencies"
    label: "Kompetencje"
  - id: "technologies"
    label: "Technologie"
  - id: "industries"
    label: "Branże"
  - id: "effects"
    label: "Efekty"
  - id: "document_types"
    label: "Dokumenty"
  - id: "roles"
    label: "Role"
explorer:
  title: "Explorer portfolio"
  public_only: true
  expand_first_branch: true
  show_counts: true
  branches:
    - id: "projects"
      label: "Projekty"
      source: "projects"
    - id: "competencies"
      label: "Kompetencje"
      source: "competencies"
    - id: "technologies"
      label: "Technologie"
      source: "technologies"
    - id: "industries"
      label: "Branże"
      source: "industries"
    - id: "effects"
      label: "Efekty"
      source: "effects"
    - id: "documents"
      label: "Dokumenty"
      source: "document_types"
---

# Panel wyszukiwarki i explorer portfolio

Explorer pokazuje wyłącznie publiczne elementy portfolio.
Nie wyświetla plików technicznych, katalogów systemowych ani treści roboczych.
