/**
 * Finds components that do the same as another one and only differ in names and
 * texts. Those should be one component that takes the difference as data: see
 * docs/decisions/0023-nothing-twice.md.
 *
 *   npm run duplicates               all libraries; fails if there is a copy
 *   npm run duplicates -- orders/    only copies that touch these libraries
 *   npm run duplicates -- --similar  also those with the same template but other code or styles
 */
import { globSync, readFileSync, existsSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../..', import.meta.url));
const args = process.argv.slice(2);
const wanted = args.filter((arg) => !arg.startsWith('--'));

/** Only shows what is put between its tags. Many do, and that is fine. */
const isOnlyASlot = (template) =>
  !template.replace(/<ng-content[^>]*>|<\/ng-content>|\s/g, '');

const components = globSync('libs/**/src/**/*.ts', { cwd: root })
  .filter((file) => !/\.(spec|stories)\.ts$/.test(file))
  .map(read)
  .filter((one) => one && !isOnlyASlot(one.template));

const copies = groupsOf(
  components,
  ({ template, code, styles }) => template + code + styles,
);
const similar = groupsOf(components, ({ template }) => template).filter(
  (group) => !copies.includes(group),
);
const isWanted = (group) =>
  !wanted.length ||
  group.some(({ library }) =>
    wanted.some((start) => library.startsWith(start)),
  );

report('do the same', copies.filter(isWanted));
if (args.includes('--similar')) {
  report('have the same template', similar.filter(isWanted));
}
const tooMany = copies
  .filter(isWanted)
  .reduce((sum, group) => sum + group.length - 1, 0);
console.log(
  `${components.length} components, ${tooMany} of them copies of another one.`,
);
process.exitCode = tooMany ? 1 : 0;

function read(file) {
  const source = readFileSync(join(root, file), 'utf8');
  if (!/^@Component\(/m.test(source)) return undefined;
  const html = join(root, file.replace(/\.ts$/, '.html'));
  const [, inline = ''] =
    source.match(/\btemplate:\s*`([\s\S]*?)`/) ??
    source.match(/\btemplate:\s*'([^'\n]*)'/) ??
    [];
  const template = existsSync(html) ? readFileSync(html, 'utf8') : inline;
  const scss = join(root, file.replace(/\.ts$/, '.scss'));
  const [, inlineStyles = ''] = source.match(/\bstyles:\s*`([\s\S]*?)`/) ?? [];
  const name = basename(file, '.ts')
    .split('-')
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join('');
  return {
    file,
    library: dirname(file)
      .replace(/^libs\//, '')
      .replace(/\/src(\/.*)?$/, ''),
    template: plain(template, name),
    styles: plain(
      existsSync(scss) ? readFileSync(scss, 'utf8') : inlineStyles,
      name,
    ),
    // Imports only repeat what the code and the template use.
    code: plain(source.slice(source.indexOf('export class')), name),
  };
}

/** Without the component's own name, texts and comments. */
function plain(code, name) {
  return code
    .replaceAll(name, 'Own')
    .replace(/\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->|^\s*\/\/.*$/gm, '')
    .replace(/'[^'\n]*'/g, "''")
    .replace(/>[^<>{}@]+</g, '><')
    .replace(/\s+/g, ' ')
    .trim();
}

function groupsOf(list, keyOf) {
  const groups = new Map();
  for (const one of list) {
    const key = keyOf(one);
    groups.set(key, [...(groups.get(key) ?? []), one]);
  }
  return [...groups.values()]
    .filter((group) => group.length > 1)
    .sort((a, b) => b.length - a.length);
}

function report(what, groups) {
  for (const group of groups) {
    console.log(`\n${group.length} ${what}:`);
    for (const { file } of group.slice(0, 5)) console.log(`  ${file}`);
    if (group.length > 5) console.log(`  … and ${group.length - 5} more`);
  }
  if (groups.length) console.log();
}
