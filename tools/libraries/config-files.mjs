/** The files around a library's code: everything except `src`. */

const json = (value) => `${JSON.stringify(value, null, 2)}\n`;

export const nameOf = (path) => path.replaceAll('/', '-');
export const importPathOf = (path) => `@marketplace/${path}`;

const PREFIXES = {
  // These were in the app, and are still what it looks like.
  shell: 'mkt',
  'design-system': 'ds',
  entities: 'entity',
  fields: 'field',
  layouts: 'layout',
  interactions: 'interaction',
  sources: 'source',
};

/** What a library's selectors start with. */
export const prefixOf = (path) => {
  const folder = path.split('/')[0];
  return PREFIXES[folder] ?? folder;
};

/** What the lint rules in `eslint.config.mjs` look at. */
export function tagsOf({ path, layer, type }) {
  const [folder, mechanism] = path.split('/');
  const tags = [`layer:${layer}`, `type:${type}`];
  // The server's own parts are in the folder `server`.
  if (layer === 'area' || layer === 'server') tags.push(`scope:${folder}`);
  if (folder === 'core') tags.push(`mechanism:${mechanism}`);
  return tags;
}

/**
 * @param library one of `planLibraries()`
 * @param hasParts whether its code is in folders with an entry point each
 * @param tested whether it has specs; a test run without any fails
 */
export function configFiles(library, { hasParts, purpose, tested }) {
  const { path, layer } = library;
  const root = `libs/${path}`;
  const up = '../'.repeat(root.split('/').length);

  return {
    'README.md': `# ${nameOf(path)}\n\n${purpose}\n`,

    'project.json': json({
      name: nameOf(path),
      $schema: `${up}node_modules/nx/schemas/project-schema.json`,
      sourceRoot: hasParts ? root : `${root}/src`,
      prefix: prefixOf(path),
      projectType: 'library',
      tags: tagsOf(library),
      // How is in `targetDefaults` of nx.json, the same for every library.
      ...(tested ? { targets: { test: {} } } : {}),
    }),

    // For its tests and for editors. The app compiles the code with its own.
    'tsconfig.json': json({
      extends: `${up}tsconfig.base.json`,
      compilerOptions: {
        outDir: `${up}dist/out-tsc`,
        types: ['vitest/globals', ...(layer === 'server' ? ['node'] : [])],
      },
      include: [hasParts ? '**/*.ts' : 'src/**/*.ts'],
    }),
  };
}
