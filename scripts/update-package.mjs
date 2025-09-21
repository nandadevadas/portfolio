import { readFileSync, writeFileSync } from 'node:fs';

const path = new URL('../package.json', import.meta.url);
const data = JSON.parse(readFileSync(path, 'utf8'));

data.scripts = {
  ...data.scripts,
  lint: 'eslint . --ext .astro,.ts,.tsx,.js',
  format: 'prettier --write "**/*.{astro,ts,tsx,js,css,md}"'
};

writeFileSync(path, JSON.stringify(data, null, 2));
