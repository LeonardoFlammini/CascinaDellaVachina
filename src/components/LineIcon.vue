<template>
  <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="paths[name] || paths.check" /></svg>
</template>

<script setup>
// icone a linea 24x24; la chiave è l'etichetta usata in rooms.js o nella pagina camera
defineProps({ name: { type: String, required: true } })

const bed = 'M3 18V6M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5M7 9.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z'
const bath = 'M3 12h18v2a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5zM6 12V5.5a2 2 0 0 1 4 0M7 19l-1 2M17 19l1 2'

const paths = {
  'Capacità': 'M9 4a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zM3 20a6 6 0 0 1 12 0M16 4.3a3.5 3.5 0 0 1 0 6.4M17.5 14.5A6 6 0 0 1 21 20',
  Letto: bed,
  Letti: bed,
  Bagno: bath,
  'Bagno finestrato': bath,
  'Wi-Fi gratuito': 'M2 8.5a15 15 0 0 1 20 0M5 12a10 10 0 0 1 14 0M8.5 15.5a5 5 0 0 1 7 0M12 19h.01',
  TV: 'M3 5h18v11H3zM8 20h8M12 16v4',
  'Aria condizionata': 'M3 5h18v7H3zM6 9h12M7 15v2a2 2 0 0 1-2 2M12 15v5M17 15v2a2 2 0 0 0 2 2',
  Armadio: 'M5 3h14v16H5zM12 3v16M9 10v2M15 10v2M7 19v2M17 19v2',
  'Accessibile per persone con disabilità': 'M11 3a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM11 8v6h5l2.5 5M11 11h4M8.5 11.5a5.5 5.5 0 1 0 7 7',
  Scrivania: 'M3 9h18M5 9v11M19 9v11M13 9v6h6M9 9V5h4',
  Asciugacapelli: 'M4 8a5 5 0 0 1 5-5l11 2v6L9 13a5 5 0 0 1-5-5zM9 6.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM8 13l2 8h3l-1.5-8.5',
  'Set cortesia': 'M9 3h6M12 3v4M8 10a3 3 0 0 1 3-3h2a3 3 0 0 1 3 3v9a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2zM8 13h8',
  'Mini frigo': 'M6 3h12v18H6zM6 10h12M9 6v1.5M9 13v3',
  'Zona Giorno': 'M5 11V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3M3 13a2 2 0 0 1 4 0v1h10v-1a2 2 0 0 1 4 0v5H3zM6 18v2M18 18v2',
  'Affaccio Cortile': 'M5 3h14v18H5zM12 3v18M5 12h14',
  'Check-in': 'M14 4h5v16h-5M3 12h11M10 8l4 4-4 4',
  'Check-out': 'M10 4H5v16h5M9 12h12M17 8l4 4-4 4',
  Colazione: 'M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 3v3M12 3v3M3 22h16',
  calendar: 'M4 5h16v16H4zM4 10h16M8 3v4M16 3v4M9 15.5l2 2 4-4',
  check: 'M5 12.5l4.5 4.5L19 7.5'
}
</script>

<style scoped>
svg {
  flex: none;
  width: 22px;
  height: 22px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}
</style>
