// Script de descarga ÚNICO (no se envía al cliente, no expone la key).
// Lee UNSPLASH_ACCESS_KEY de .env, descarga imágenes a public/images/<variante>/
// y guarda attribution.json con autor/links (requisito de Unsplash).
//
// Uso:
//   node scripts/fetch-unsplash.mjs                  -> set variante1 completo
//   node scripts/fetch-unsplash.mjs medallas         -> solo "medallas" (v1)
//   node scripts/fetch-unsplash.mjs --variant 2      -> set variante2 completo
//   node scripts/fetch-unsplash.mjs --variant 2 hero -> solo "hero" (v2)
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = join(__dirname, '..')

// --- leer .env ---
function readEnv() {
  const txt = readFileSync(join(root, '.env'), 'utf8')
  const env = {}
  for (const line of txt.split('\n')) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/)
    if (m) env[m[1]] = m[2].trim()
  }
  return env
}

const { UNSPLASH_ACCESS_KEY } = readEnv()
if (!UNSPLASH_ACCESS_KEY) {
  console.error('Falta UNSPLASH_ACCESS_KEY en .env')
  process.exit(1)
}

// sets por variante: { dir, targets: [{ name, query, index? }] }
const SETS = {
  1: {
    dir: 'variante1',
    targets: [
      { name: 'hero', query: 'gold trophies award' },
      { name: 'copas-trofeos', query: 'trophy cup champion' },
      { name: 'medallas', query: 'olympic gold medals winner', index: 1 },
      { name: 'plaquetas', query: 'engraved metal plaque award' },
      { name: 'llaveros', query: 'metal keychain' },
      { name: 'serigrafia', query: 'screen printing workshop' },
      { name: 'grabado', query: 'metal engraving craft' },
      { name: 'destacado', query: 'trophy award celebration', index: 1 },
    ],
  },
  2: {
    // set minimalista: fondos claros / estudio / sujeto único
    dir: 'variante2',
    targets: [
      { name: 'hero', query: 'gold trophy minimal beige background' },
      { name: 'destacado', query: 'gold trophy award', index: 3 },
      { name: 'copas-trofeos', query: 'silver trophy cup award', index: 2 },
      { name: 'medallas', query: 'olympic gold medals winner', index: 1 },
      { name: 'plaquetas', query: 'engraved metal plaque award', index: 0 },
      { name: 'llaveros', query: 'keychain white background product' },
      { name: 'serigrafia', query: 'screen printing minimal studio' },
      { name: 'grabado', query: 'brass engraved letters metal' },
    ],
  },
}

const headers = { Authorization: `Client-ID ${UNSPLASH_ACCESS_KEY}` }

async function searchOne(query, index = 0) {
  const url = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(
    query,
  )}&per_page=5&orientation=landscape&content_filter=high`
  const res = await fetch(url, { headers })
  if (!res.ok) throw new Error(`search ${query}: ${res.status} ${await res.text()}`)
  const data = await res.json()
  if (!data.results?.length) throw new Error(`sin resultados para "${query}"`)
  return data.results[index] ?? data.results[0]
}

async function download(photo, name, outDir) {
  // tracking de descarga (buena práctica Unsplash)
  if (photo.links?.download_location) {
    await fetch(photo.links.download_location, { headers }).catch(() => {})
  }
  const src = `${photo.urls.raw}&w=1600&q=80&fm=jpg&fit=crop`
  const res = await fetch(src)
  if (!res.ok) throw new Error(`download ${name}: ${res.status}`)
  const buf = Buffer.from(await res.arrayBuffer())
  writeFileSync(join(outDir, `${name}.jpg`), buf)
  return {
    file: `${name}.jpg`,
    description: photo.description || photo.alt_description || '',
    author: photo.user?.name,
    authorUrl: photo.user?.links?.html,
    photoUrl: photo.links?.html,
  }
}

async function main() {
  // parsear args: --variant N + filtros opcionales por nombre
  const argv = process.argv.slice(2)
  let variant = '1'
  const names = []
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--variant') variant = argv[++i]
    else names.push(argv[i])
  }

  const set = SETS[variant]
  if (!set) {
    console.error(`Variante desconocida: ${variant} (disponibles: ${Object.keys(SETS).join(', ')})`)
    process.exit(1)
  }

  const outDir = join(root, 'public', 'images', set.dir)
  if (!existsSync(outDir)) mkdirSync(outDir, { recursive: true })

  const targets = names.length
    ? set.targets.filter((t) => names.includes(t.name))
    : set.targets

  // merge con la atribución existente (para re-bajar imágenes sueltas)
  const attrPath = join(outDir, 'attribution.json')
  const byFile = new Map()
  if (existsSync(attrPath)) {
    for (const e of JSON.parse(readFileSync(attrPath, 'utf8'))) byFile.set(e.file, e)
  }

  for (const t of targets) {
    try {
      const photo = await searchOne(t.query, t.index ?? 0)
      const info = await download(photo, t.name, outDir)
      byFile.set(info.file, info)
      console.log(`✓ [${set.dir}] ${t.name}.jpg  — ${info.author}`)
    } catch (err) {
      console.error(`✗ ${t.name}: ${err.message}`)
    }
  }

  const attribution = [...byFile.values()]
  writeFileSync(attrPath, JSON.stringify(attribution, null, 2))
  console.log(`\n${set.dir}: ${targets.length} objetivo(s). Atribución total → attribution.json (${attribution.length})`)
}

main()
