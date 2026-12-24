// Converte le foto di public/images in WebP (lato lungo max 2000 px) ed elimina gli originali.
// Uso: node scripts/convert-images.mjs   (gli originali restano nella storia di git)
import sharp from 'sharp'
import { readdir, unlink, stat } from 'node:fs/promises'
import { join, extname } from 'node:path'

sharp.cache(false) // su Windows sharp tiene i file aperti e unlink fallisce
const ROOT = 'public/images'

async function* walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name)
    if (e.isDirectory()) yield* walk(p)
    else yield p
  }
}

let before = 0, after = 0
for await (const file of walk(ROOT)) {
  if (!/\.(jpe?g|png)$/i.test(file)) continue
  const out = file.slice(0, -extname(file).length) + '.webp'
  before += (await stat(file)).size
  await sharp(file).rotate().resize({ width: 2000, height: 2000, fit: 'inside', withoutEnlargement: true }).webp({ quality: 80 }).toFile(out)
  const size = (await stat(out)).size
  if (!size) throw new Error(`Conversione fallita, originale conservato: ${file}`)
  after += size
  await unlink(file)
}
console.log(`${(before / 1e6).toFixed(0)} MB -> ${(after / 1e6).toFixed(0)} MB`)
