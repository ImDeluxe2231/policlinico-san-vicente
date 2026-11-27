import {readFile, writeFile, mkdir, access} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'
import path from 'node:path'

const frontend = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(frontend, 'dist')
await access(path.join(dist, 'index.html'))
const snapshot = JSON.parse(await readFile(path.join(frontend, 'netlify-data/public-content.json'), 'utf8'))
if (snapshot.version !== 1 || !snapshot.responses?.['/api/catalogo/']?.services?.length) {
  throw new Error('Falta el catálogo público. Ejecuta tools/export_netlify_content.py antes de publicar.')
}
const rules = ['# Respuestas públicas exportadas de Django; no hay servidor ni base de datos en Netlify.']
for (const [endpoint, data] of Object.entries(snapshot.responses)) {
  if (!/^\/api\/(?:[-a-zA-Z0-9_]+\/)+$/.test(endpoint)) throw new Error(`Ruta no permitida: ${endpoint}`)
  const destination = `/_content/${endpoint.slice(5, -1)}.json`
  const file = path.join(dist, destination.slice(1))
  await mkdir(path.dirname(file), {recursive: true})
  await writeFile(file, JSON.stringify(data), 'utf8')
  rules.push(`${endpoint} ${destination} 200`, `${endpoint.slice(0, -1)} ${destination} 200`)
}
await writeFile(path.join(dist, 'api-unavailable.json'), JSON.stringify({
  message: 'Esta versión utiliza atención directa por WhatsApp o teléfono.',
}), 'utf8')
// Las API no exportadas nunca deben devolver index.html ni simular un registro.
rules.push('/api/* /api-unavailable.json 404', '/* /index.html 200')
await writeFile(path.join(dist, '_redirects'), rules.join('\n') + '\n', 'utf8')
await writeFile(path.join(dist, '_headers'), `/_content/*
  Content-Type: application/json; charset=utf-8
  X-Content-Type-Options: nosniff
/assets/*
  Cache-Control: public, max-age=31536000, immutable
/*
  Referrer-Policy: strict-origin-when-cross-origin
  X-Content-Type-Options: nosniff
`, 'utf8')
// Se conserva el estado de revisión y la exclusión de buscadores del proyecto local.
await writeFile(path.join(dist, 'robots.txt'), 'User-agent: *\nDisallow: /\n', 'utf8')
console.log(`Netlify listo: ${Object.keys(snapshot.responses).length} rutas públicas, recursos locales y navegación interna.`)
