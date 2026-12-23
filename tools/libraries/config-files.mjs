/** The files around a library's code: everything except `src`. */

const VERSION = '0.0.1';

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
export function tagsOf({ path, layer, type }, generated) {
  const [folder, mechanism] = path.split('/');
  const tags = [`layer:${layer}`, `type:${type}`];
  // The server's own parts are in the folder `server`.
  if (layer === 'area' || layer === 'server') tags.push(`scope:${folder}`);
  if (folder === 'core') tags.push(`mechanism:${mechanism}`);
  if (generated) tags.push('origin:generated');
  return tags;
}

/**
 * @param library one of `planLibraries()`
 * @param tested whether it has specs; a test run without any fails
 * @param dependencies npm packages and `@marketplace/...` paths its code imports
 */
export function configFiles(
  library,
  { dependencies, generated, purpose, tested },
) {
  const { path, layer } = library;
  const runsOn = layer === 'server' ? ['node'] : [];
  const root = `libs/${path}`;
  const up = '../'.repeat(root.split('/').length);

  return {
    'README.md': `# ${nameOf(path)}\n\n${purpose}\n`,

    'eslint.config.mjs': `import { libraryConfig } from '${up}eslint.config.mjs';

export default await libraryConfig('${prefixOf(path)}');
`,

    'ng-package.json': json({
      $schema: `${up}node_modules/ng-packagr/ng-package.schema.json`,
      dest: `${up}dist/${root}`,
      deleteDestPath: false,
      lib: { entryFile: 'src/index.ts' },
    }),

    'package.json': json({
      name: importPathOf(path),
      version: VERSION,
      ...(Object.keys(dependencies).length
        ? { peerDependencies: dependencies }
        : {}),
      sideEffects: false,
      private: true,
    }),

    'project.json': json({
      name: nameOf(path),
      $schema: `${up}node_modules/nx/schemas/project-schema.json`,
      sourceRoot: `${root}/src`,
      prefix: prefixOf(path),
      projectType: 'library',
      tags: tagsOf(library, generated),
      targets: {
        build: {
          executor: '@nx/angular:ng-packagr-lite',
          outputs: ['{workspaceRoot}/dist/{projectRoot}'],
          defaultConfiguration: 'production',
          options: {
            project: `${root}/ng-package.json`,
            tsConfig: `${root}/tsconfig.lib.json`,
          },
          configurations: {
            production: { tsConfig: `${root}/tsconfig.lib.prod.json` },
            development: {},
          },
        },
        ...(tested
          ? {
              test: {
                executor: '@nx/angular:unit-test',
                options: { watch: false },
              },
            }
          : {}),
      },
    }),

    'tsconfig.json': json({
      extends: `${up}tsconfig.base.json`,
      files: [],
      include: [],
      references: [
        { path: './tsconfig.lib.json' },
        { path: './tsconfig.spec.json' },
      ],
    }),

    'tsconfig.lib.json': json({
      extends: './tsconfig.json',
      compilerOptions: {
        outDir: `${up}dist/out-tsc`,
        declaration: true,
        declarationMap: true,
        inlineSources: true,
        types: runsOn,
      },
      include: ['src/**/*.ts'],
      exclude: ['src/**/*.spec.ts', 'src/**/*.test.ts'],
    }),

    'tsconfig.lib.prod.json': json({
      extends: './tsconfig.lib.json',
      compilerOptions: { declarationMap: false },
      angularCompilerOptions: {},
    }),

    'tsconfig.spec.json': json({
      extends: './tsconfig.json',
      compilerOptions: {
        outDir: `${up}dist/out-tsc`,
        types: ['vitest/globals', ...runsOn],
      },
      include: ['src/**/*.ts', 'src/**/*.d.ts'],
    }),
  };
}

export { VERSION };
