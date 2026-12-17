// Downloads selected unDraw illustrations and recolors the default
// accent (#6c63ff) to the Vamika brand orange. Usage: node scripts/fetch-undraw.mjs
import { writeFile, mkdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';

const BRAND = '#F7941E';
const OUT = 'public/images';

const assets = {
  'hero.svg': 'https://cdn.undraw.co/illustration/programming_j1zw.svg',
  'about.svg': 'https://cdn.undraw.co/illustrations/team-collaboration_phnf.svg',
  'about-team.svg': 'https://cdn.undraw.co/illustration/scrum-board_7bgh.svg',
  'services/software.svg': 'https://cdn.undraw.co/illustrations/source-code_m0vh.svg',
  'services/web-dev.svg': 'https://cdn.undraw.co/illustration/web-developer_gxaa.svg',
  'services/web-design.svg': 'https://cdn.undraw.co/illustration/web-design-showcase_6t2l.svg',
  'services/branding.svg': 'https://cdn.undraw.co/illustrations/logo-design_530k.svg',
  'services/seo.svg': 'https://cdn.undraw.co/illustration/web-search_7oif.svg',
  'services/mobile.svg': 'https://cdn.undraw.co/illustration/mobile-app_aftb.svg',
  'services/ecommerce.svg': 'https://cdn.undraw.co/illustration/online-shopping_po8w.svg',
};

for (const [name, url] of Object.entries(assets)) {
  const res = await fetch(url);
  if (!res.ok) { console.log(`FAIL ${name} <- ${url} (${res.status})`); continue; }
  let svg = await res.text();
  svg = svg.replace(/#6c63ff/gi, BRAND);
  const dest = join(OUT, name);
  await mkdir(dirname(dest), { recursive: true });
  await writeFile(dest, svg);
  const recolored = /#F7941E/i.test(svg);
  console.log(`OK ${name} (${svg.length} bytes, recolored: ${recolored})`);
}
