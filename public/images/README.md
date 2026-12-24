# Foto del sito

Tutte le foto sono `.webp` in `public/images/<cartella>/`. Le cartelle `hero/`, `gallery/` e `location/` servono alle pagine; `rooms/<slug>/` alle camere (vedi `rooms/GALLERY-GUIDE.md`); `hero/` non compare in galleria.

## Aggiungere una foto

1. Metti il file (anche `.jpg` o `.png`) nella cartella giusta, con nome in kebab-case descrittivo (`lago-lungo-pontile`).
2. Esegui `node scripts/convert-images.mjs`: porta il lato lungo a 2000 px, crea il `.webp` e **cancella l'originale** (tienine una copia se non è già in git).
3. Nel codice usa il nome senza estensione: `img('gallery/lago-lungo-pontile')` da `src/utils/images.js`, oppure `image="gallery/lago-lungo-pontile"` in `PageHeader`.

Se la chiave non esiste, in dev la console avvisa e l'immagine resta vuota.

Il logo (`src/assets/logo`) e la favicon (`public/favicon.jpg`) sono JPG; l'immagine per i social è `public/og-image.jpg`, che deve restare JPG perché alcuni servizi non leggono WebP.
