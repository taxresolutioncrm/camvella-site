// Guard the six HOA workflow cards: each destination must have a real,
// distinct, semantically described hero photo, never a blank navy-only header.
import { readFileSync } from 'node:fs'
const base = new URL('../src/pages/features/', import.meta.url)
const pages = ['hoa-accounting','violations','arc','board-portal','work-orders','communications']
const ids = new Set()
for (const name of pages) {
  const source = readFileSync(new URL(name + '.astro', base), 'utf8')
  const photo = source.match(/images\.unsplash\.com\/(photo-[\w-]+)/)?.[1]
  if (!photo) throw new Error(name + ': missing hero image')
  if (ids.has(photo)) throw new Error(name + ': duplicate hero image ' + photo)
  ids.add(photo)
  if (name === 'hoa-accounting') {
    if (!source.includes('accounting-photo-hero__visual'))
      throw new Error(name + ': accounting photo hero removed')
  } else {
    if (!source.includes('import FeaturePhotoHero') ||
        !source.includes('<FeaturePhotoHero') ||
        !source.includes('imageAlt=') ||
        !source.includes('caption='))
      throw new Error(name + ': missing accessible topic-specific photo hero')
  }
}
const component = readFileSync(new URL('../src/components/FeaturePhotoHero.astro', import.meta.url), 'utf8')
if (!component.includes('object-fit: cover') ||
    !component.includes('@media(max-width:860px)') ||
    !component.includes('fetchpriority="high"'))
  throw new Error('Feature photo hero lost responsive or performance contract')
console.log('Camvella feature hero audit PASS: 6 distinct, topic-specific photographic hero sections.')
