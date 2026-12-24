// Tutte le foto di public/images, indicate senza estensione: img('hero/cancello-aperto').
// Vite restituisce l'indirizzo con hash e base URL; cambiare formato non richiede di toccare il codice.
const modules = import.meta.glob('/public/images/**/*.{jpg,jpeg,png,webp}', { eager: true, query: '?url', import: 'default' })

export const images = Object.fromEntries(
  Object.entries(modules).map(([path, url]) => [path.replace('/public/images/', '').replace(/\.\w+$/, ''), url])
)

export const img = (key) => images[key] ?? ''
