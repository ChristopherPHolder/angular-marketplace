/**
 * Copies a marketplace built with WordPress and the Listivo theme into a folder
 * a market can start with. See docs/adopting.md.
 *
 *   npm run import-listivo -- markets/boats/import.json markets/boats
 *
 * The first is a plan like example.json: where the site keeps what. It names
 * real people, so it stays with what was copied, out of git.
 *
 * It asks the site's public API and reads its public pages. Phone numbers and
 * e-mail addresses are never copied, also not out of descriptions.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import { Site } from './site.mjs';
import { toRecords } from './to-records.mjs';

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    // Pages that were read once aren't asked for again.
    cache: { type: 'string', default: 'tmp/import' },
    'without-pictures': { type: 'boolean', default: false },
  },
});
const [planFile, folder] = positionals;
if (!planFile || !folder) {
  console.error('Give the plan first, then the folder to write to.');
  process.exit(1);
}

const plan = JSON.parse(readFileSync(planFile, 'utf8'));
const site = new Site(plan.site, values.cache);

const [listings, authors, posts] = await Promise.all([
  site.all('listings'),
  site.all('users'),
  site.all('posts', '_embed=wp:featuredmedia,wp:term'),
]);
const texts = await Promise.all(
  (plan.pages ?? []).map((slug) => site.all('pages', `slug=${slug}`)),
);
console.log(
  `${listings.length} listings, ${authors.length} people, ${posts.length} articles`,
);
const pages = await site.pages(listings.map(({ link }) => link));
const featured = await site.page(plan.featuredOn);
const profiles = await site.page(plan.profilesOn);

const { pictures, ...records } = toRecords(plan, {
  listings,
  authors,
  posts,
  texts: texts.flat(),
  pages,
  featured,
  profiles,
});

mkdirSync(folder, { recursive: true });
for (const [name, content] of Object.entries(records)) {
  writeFileSync(
    join(folder, `${name}.json`),
    `${JSON.stringify(content, null, 1)}\n`,
  );
  console.log(`${name}: ${content.length}`);
}
if (!values['without-pictures']) {
  const missing = await site.download(pictures, join(folder, 'files'));
  console.log(
    `${pictures.size - missing.length} files, ${missing.length} missing`,
  );
  for (const one of missing.slice(0, 10)) console.log(`  ${one}`);
}
