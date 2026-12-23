# Foto delle camere

Ogni camera ha una cartella `public/images/rooms/<slug>/` (lo slug è quello di `src/config/rooms.js`).
Le foto in cartella vengono trovate in automatico: non serve elencarle nel codice.

## Nomi dei file

- Qualsiasi nome `.jpg`/`.jpeg`/`.png`/`.webp`, ad esempio `camera-chiara-letto.jpeg`, `bagno-chiara-2.jpeg`.
- `camera-<slug>-letto.jpeg` è la prima foto del carosello.
- Le altre seguono l'ordine del primo numero nel nome (senza numero vengono prima).
- La copertina nella lista camere è scelta dal suffisso del nome (vedi `RoomsView.vue`).

## Aggiungere una camera

1. Aggiungi la voce in `src/config/rooms.js`.
2. Crea la cartella `public/images/rooms/<slug>/` con le foto.

## Consigli

- Larghezza consigliata 1600 px, formato JPG, idealmente sotto 500 KB (molte foto attuali pesano 3-7 MB: vedi `TODO.local.md`).
- Luce naturale, ambiente in ordine; includi vista d'insieme, letto, bagno, dettagli.
- Le foto si aprono a schermo intero al clic; nel carosello sono ritagliate (`object-fit: cover`).
