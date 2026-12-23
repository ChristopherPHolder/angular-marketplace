import nx from '@nx/eslint-plugin';

/** The parts of the business. `npm run map` checks this list against the plan. */
export const AREAS = [
  'account',
  'advertising',
  'analytics',
  'automation',
  'blocks',
  'business',
  'communication',
  'community',
  'company-site',
  'compliance',
  'content',
  'customers',
  'developers',
  'discovery',
  'documents',
  'earnings',
  'finance',
  'fleet',
  'insights',
  'learning',
  'listing',
  'live',
  'marketing',
  'operations',
  'orders',
  'platform',
  'product',
  'product-data',
  'purchase',
  'purchasing',
  'repairs',
  'saleroom',
  'search',
  'selling',
  'services',
  'staff',
  'stores',
  'studio',
  'venues',
  'warehouse',
];

/** From top to bottom. Each may use itself and what is below. */
const LAYERS = ['area', 'entities', 'core', 'design-system', 'toolkit'];
const tags = (dimension, names) => names.map((name) => `${dimension}:${name}`);

// The rules and the reasons for them: docs/architecture.md
const depConstraints = [
  // Which layer it is in.
  {
    sourceTag: 'layer:app',
    onlyDependOnLibsWithTags: ['layer:*'],
  },
  {
    // Around the pages of the areas. It knows none of them: the app tells it.
    sourceTag: 'layer:shell',
    onlyDependOnLibsWithTags: tags('layer', [
      'shell',
      'core',
      'design-system',
      'toolkit',
    ]),
  },
  ...LAYERS.map((layer, index) => ({
    sourceTag: `layer:${layer}`,
    onlyDependOnLibsWithTags: tags('layer', LAYERS.slice(index)),
  })),
  {
    sourceTag: 'layer:sources',
    onlyDependOnLibsWithTags: tags('layer', [
      'sources',
      'entities',
      'core',
      'toolkit',
    ]),
  },
  {
    // What it may use of an area is narrowed below: only the rules of its own.
    sourceTag: 'layer:server',
    onlyDependOnLibsWithTags: tags('layer', [
      'server',
      'sources',
      'entities',
      'core',
      'toolkit',
      'area',
    ]),
  },

  // Which area it belongs to. Areas meet through widgets, actions, topics and routes.
  ...AREAS.map((area) => ({
    sourceTag: `scope:${area}`,
    onlyDependOnLibsWithTags: [
      `scope:${area}`,
      ...tags('layer', LAYERS.slice(1)),
      // Only for `<area>/server`. The layers above keep it from everybody else.
      'scope:server',
      'layer:sources',
    ],
  })),
  {
    // The server's own parts don't know the areas that plug into it.
    sourceTag: 'scope:server',
    onlyDependOnLibsWithTags: [
      'scope:server',
      ...tags('layer', ['sources', 'entities', 'core', 'toolkit']),
    ],
  },

  // What it is for.
  { sourceTag: 'type:app', onlyDependOnLibsWithTags: ['type:*'] },
  {
    // Lists what there is. Only the app may use it, which has every type.
    sourceTag: 'type:registration',
    onlyDependOnLibsWithTags: tags('type', [
      'shell',
      'widget',
      'ui',
      'data-access',
      'util',
    ]),
  },
  {
    sourceTag: 'type:shell',
    onlyDependOnLibsWithTags: tags('type', [
      'feature',
      'data-access',
      'util',
      'testing',
    ]),
  },
  ...['feature', 'widget'].map((type) => ({
    sourceTag: `type:${type}`,
    onlyDependOnLibsWithTags: tags('type', [
      'ui',
      'data-access',
      'util',
      'testing',
    ]),
  })),
  {
    sourceTag: 'type:ui',
    onlyDependOnLibsWithTags: tags('type', ['ui', 'util', 'testing']),
    bannedExternalImports: ['@angular/common/http'],
  },
  {
    sourceTag: 'type:data-access',
    onlyDependOnLibsWithTags: tags('type', [
      'data-access',
      'contract',
      'util',
      'testing',
    ]),
  },
  {
    // Sources too. That they know nothing of the rest is up to their layer.
    sourceTag: 'type:server',
    onlyDependOnLibsWithTags: tags('type', [
      'server',
      'contract',
      'util',
      'testing',
    ]),
  },
  {
    sourceTag: 'type:testing',
    onlyDependOnLibsWithTags: tags('type', [
      'testing',
      'server',
      'data-access',
      'contract',
      'util',
    ]),
  },
  { sourceTag: 'type:contract', onlyDependOnLibsWithTags: ['type:util'] },
  { sourceTag: 'type:util', onlyDependOnLibsWithTags: ['type:util'] },
  // Only `account` signs people in; everyone else asks `session` and `permissions`.
  // On the server, `server/session` is built on it. There the areas may use that,
  // and only what they import themselves counts.
  ...AREAS.filter((area) => area !== 'account').map((area) => ({
    allSourceTags: ['layer:server', `scope:${area}`],
    onlyDependOnLibsWithTags: [
      `scope:${area}`,
      'scope:server',
      ...tags('layer', ['sources', 'entities', 'toolkit']),
      '/^mechanism:(?!authentication$)/',
    ],
  })),
  ...AREAS.filter((area) => area !== 'account').map((area) => ({
    allSourceTags: ['layer:area', `scope:${area}`],
    notDependOnLibsWithTags: ['mechanism:authentication'],
  })),
  {
    sourceTag: 'layer:entities',
    notDependOnLibsWithTags: ['mechanism:authentication'],
  },
];

const eslintConfig = [
  ...nx.configs['flat/base'],
  ...nx.configs['flat/typescript'],
  ...nx.configs['flat/javascript'],
  {
    ignores: ['**/dist', '**/out-tsc', '**/.claude'],
  },
  {
    files: ['**/*.ts', '**/*.js', '**/*.mjs'],
    rules: {
      // `_` says that something is there and not needed. A guard for a template names what it checks.
      '@typescript-eslint/no-unused-vars': [
        'warn',
        { argsIgnorePattern: '^(_|context$)', varsIgnorePattern: '^_' },
      ],
      '@nx/enforce-module-boundaries': [
        'error',
        {
          enforceBuildableLibDependency: true,
          allow: ['^.*/eslint(\\.base)?\\.config\\.[cm]?[jt]s$'],
          banTransitiveDependencies: true,
          depConstraints,
        },
      ],
      // docs/decisions/0019-one-html-for-every-screen.md
      'no-restricted-syntax': [
        'error',
        {
          selector:
            'MemberExpression[property.name=/^(userAgent|userAgentData)$/]',
          message:
            'Never guess the device. One HTML for every screen, and CSS switches.',
        },
        {
          selector: "Program > VariableDeclaration[kind='let']",
          message:
            'On the server a module is shared by all visitors. Keep what changes in a service.',
        },
      ],
    },
  },
];

const selectors = (prefix) => ({
  files: ['**/*.ts'],
  rules: {
    '@angular-eslint/directive-selector': [
      'error',
      { type: 'attribute', prefix, style: 'camelCase' },
    ],
    '@angular-eslint/component-selector': [
      'error',
      { type: 'element', prefix, style: 'kebab-case' },
    ],
  },
});

/** Everything with Angular code in it. */
export const angularConfig = (prefix) => [
  ...nx.configs['flat/angular'],
  ...nx.configs['flat/angular-template'],
  ...eslintConfig,
  selectors(prefix),
];

/** A library, which also has to say what it depends on. */
export const libraryConfig = async (prefix) => [
  ...angularConfig(prefix),
  {
    files: ['**/*.json'],
    rules: {
      '@nx/dependency-checks': [
        'error',
        {
          ignoredFiles: [
            '{projectRoot}/eslint.config.mjs',
            '{projectRoot}/src/**/*.spec.ts',
          ],
        },
      ],
    },
    languageOptions: { parser: await import('jsonc-eslint-parser') },
  },
];

export default eslintConfig;
