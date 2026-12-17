// Crops a full-page screenshot to a top-aligned 16:10 thumbnail.
// Usage: node scripts/crop-shot.mjs <input> <output>
import sharp from 'sharp';

const [, , input, output, topArg] = process.argv;
const top = Number(topArg) || 0;
const meta = await sharp(input).metadata();
const width = meta.width;
const height = Math.min(Math.round(width * 10 / 16), meta.height - top);

await sharp(input)
  .extract({ left: 0, top, width, height })
  .resize(760, 480, { fit: 'cover' })
  .jpeg({ quality: 82 })
  .toFile(output);

console.log(`cropped ${input} (${meta.width}x${meta.height}) -> ${output} (760x480)`);
