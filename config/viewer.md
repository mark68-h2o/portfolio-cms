---
viewer:
  pdf:
    enabled: true
    library: "pdfjs"
    # Szerokość jednego renderu strony. Zmniejszenie wartości tworzy więcej kolumn.
    thumbnail_width: 300
    # Biblioteka jest ładowana bez pokazywania standardowego interfejsu PDF.
    module_url: "vendor/pdfjs/pdf.min.mjs"
    worker_url: "vendor/pdfjs/pdf.worker.min.mjs"
    allow_download: false
    allow_print: false
    allow_open_new_window: false
    allow_zoom: false
  image:
    enabled: true
    max_width_px: 900
    allow_open_new_window: false
  video:
    enabled: true
    max_width_px: 900
    allow_download: false
    allow_picture_in_picture: false
    allow_remote_playback: false
documents:
  show_only_published: true
---
# Viewer
