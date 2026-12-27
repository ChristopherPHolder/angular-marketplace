/**
 * What the deployment of a branch is called: it ends up in its address, which
 * takes small letters, digits and dashes. `main` is the live one, and no other
 * branch gets that name.
 *
 *   node tools/deploy/stage.mjs feat/map-search    feat-map-search
 */
const [branch = ''] = process.argv.slice(2);
/** `marketplace-` goes in front, and a part of an address has 63 letters at most. */
const MOST = 50;

const name = branch
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, '-')
  .slice(0, MOST)
  .replace(/^-+|-+$/g, '');

if (!name || (name === 'main' && branch !== 'main')) {
  console.error(`A deployment can't be called after the branch "${branch}"`);
  process.exit(1);
}
console.log(name);
