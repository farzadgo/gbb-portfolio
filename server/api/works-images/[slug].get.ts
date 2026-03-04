import { readdirSync } from 'fs'
import { join } from 'path'

export default defineEventHandler((event) => {
  const slug = getRouterParam(event, 'slug')

  const dir = join(process.cwd(), 'public', 'works', slug!)

  let files: string[]
  try {
    files = readdirSync(dir)
  } catch {
    return []
  }

  return files
    .filter(f => f !== 'thumb.jpg' && /\.(jpg|jpeg|png|gif|webp)$/i.test(f))
    .sort()
    .map(f => `/works/${slug}/${f}`)
})
