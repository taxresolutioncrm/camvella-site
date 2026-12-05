// Verify the actual Astro output that Cloudflare will publish, not just source.
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'

const dist = fileURLToPath(new URL('../dist/', import.meta.url))
const expected = new Map([
  ['communications', 'photo-1514464750060-00e6e34c8b8c'],
  ['work-orders', 'photo-1774109556498-652c0458d4af'],
])
for (const [slug, imageId] of expected) {
  const path = join(dist, 'features', slug, 'index.html')
  const html = readFileSync(path, 'utf8')
  if (!html.includes('feature-photo-hero') || !html.includes(imageId)) {
    throw new Error(`Camvella built HTML mismatch: /features/${slug}/ has no expected hero photo ${imageId}`)
  }
  const obsolete = {
    communications: 'photo-1758876020967-e5a80e49463a',
    'work-orders': 'photo-1778465031055-4cef679a389f',
  }[slug]
  if (html.includes(obsolete)) {
    throw new Error(`Camvella built HTML contains obsolete /features/${slug}/ hero photo`)
  }
  console.log(`PASS /features/${slug}/ built image: ${imageId}`)
}
