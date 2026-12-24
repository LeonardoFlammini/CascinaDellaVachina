# Foto delle camere

Ogni camera ha una cartella `public/images/rooms/<slug>/` (lo slug è quello di `src/config/rooms.js`).
Le foto in cartella vengono trovate in automatico: non serve elencarle nel codice.

## Nomi dei file

- Qualsiasi nome preferibilmente `.webp` (usa `node scripts/convert-images.mjs`), ad esempio `camera-chiara-letto.webp`, `bagno-chiara-2.webp`.
- `camera-<slug>-letto` (l'estensione non conta) è la prima foto del carosello.
- Le altre seguono l'ordine del primo numero nel nome (senza numero vengono prima).
- La copertina nella lista camere è scelta dal suffisso del nome (vedi `RoomsView.vue`).

## Aggiungere una camera

1. Aggiungi la voce in `src/config/rooms.js`.
2. Crea la cartella `public/images/rooms/<slug>/` con le foto.

## Consigli

- Lo script porta il lato lungo a 2000 px, WebP qualità 80.
- Luce naturale, ambiente in ordine; includi vista d'insieme, letto, bagno, dettagli.
- Le foto si aprono a schermo intero al clic; nel carosello sono ritagliate (`object-fit: cover`).
