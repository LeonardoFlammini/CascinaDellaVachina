// Tutte le foto .webp di public/images (vedi scripts/convert-images.mjs), indicate senza estensione: img('hero/cancello-aperto').
// Vite restituisce l'indirizzo con hash e base URL; cambiare formato non richiede di toccare il codice.
const modules = import.meta.glob('/public/images/**/*.webp', { eager: true, query: '?url', import: 'default' })

export const images = Object.fromEntries(
  Object.entries(modules).map(([path, url]) => [path.replace('/public/images/', '').replace(/\.\w+$/, ''), url])
)

export const img = (key) => {
  if (!(key in images)) {
    // In dev una chiave sbagliata si nota subito; in build il controllo è solo a vista.
    if (import.meta.env.DEV) console.warn(`img(): nessuna foto "${key}" in public/images`)
    return ''
  }
  return images[key]
}
