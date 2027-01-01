import { readdir, mkdir } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const sourceDir = path.resolve('src/assets/work')
const outputDir = path.resolve('public/work')
const sourceFiles = (await readdir(sourceDir)).filter(file => /\.(png|jpe?g|webp)$/i.test(file))

await mkdir(outputDir, { recursive: true })

for (const file of sourceFiles) {
  const source = path.join(sourceDir, file)
  const base = path.basename(file, path.extname(file))
  const metadata = await sharp(source).metadata()
  if (!metadata.width || !metadata.height) throw new Error(`Image dimensions are missing for ${file}`)

  const widths = [...new Set([480, 800, 1200, metadata.width].filter(width => width <= metadata.width))]
  await Promise.all(widths.map(width =>
    sharp(source)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 86, effort: 5 })
      .toFile(path.join(outputDir, `${base}-${width}.webp`)),
  ))
  await sharp(source)
    .jpeg({ quality: 90, mozjpeg: true })
    .toFile(path.join(outputDir, `${base}.jpg`))
}

console.log(`Optimized ${sourceFiles.length} project images`)
