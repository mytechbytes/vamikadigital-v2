// Trims the uniform white border from the source logo and writes a clean PNG.
// Usage: node scripts/trim-logo.mjs <input> <output>
import sharp from 'sharp';

const [, , input = 'assets/logo.jpg', output = 'public/images/logo.png'] = process.argv;

const meta = await sharp(input).metadata();
console.log('input:', meta.width, 'x', meta.height);

await sharp(input)
  .trim({ background: '#ffffff', threshold: 12 })
  .extend({ top: 18, bottom: 18, left: 18, right: 18, background: '#ffffff' })
  .png()
  .toFile(output);

const out = await sharp(output).metadata();
console.log('output:', out.width, 'x', out.height, '->', output);
