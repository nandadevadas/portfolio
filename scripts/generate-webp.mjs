import sharp from 'sharp';
import { join } from 'node:path';

const images = ['photosynthesis', 'homeostasis'];

await Promise.all(
  images.map(async (name) => {
    const source = join(process.cwd(), 'public', 'images', `${name}.jpg`);
    const target = join(process.cwd(), 'public', 'images', `${name}.webp`);
    await sharp(source).resize(1200, 675, { fit: 'cover' }).toFormat('webp', { quality: 80 }).toFile(target);
  })
);
