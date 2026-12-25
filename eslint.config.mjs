import nx from '@nx/eslint-plugin';
import { readdirSync } from 'node:fs';
import { prefixOf } from './tools/libraries/config-files.mjs';
import { MAY_USE } from './tools/libraries/type-rules.mjs';

/** The parts of the business. `npm run map` checks this list against the plan. */
export const AREAS = [
  'account',
  'advertising',
  'analytics',
  'automation',
  'blocks',
  'business',
  'catalog-ops',
  'commissions',
  'communication',
  'community',
  'company-site',
  'compliance',
  'content',
  'contract-pricing',
  'cross-border',
  'customers',
  'developers',
  'discovery',
  'documents',
  'earnings',
  'facilities',
  'field-service',
  'finance',
  'fleet',
  'fulfilment',
  'helpdesk',
  'identity',
  'insights',
  'insurance',
  'integrations',
  'learning',
  'listing',
  'live',
  'marketing',
  'merchandising',
  'operations',
  'orders',
  'organization',
  'personalization',
  'planning',
  'platform',
  'procurement',
  'product',
  'product-data',
  'projects',
  'purchase',
  'purchasing',
  'quality',
  'quoting',
  'recurring',
  'rentals',
  'repairs',
  'reporting',
  'returns-center',
  'rewards',
  'rules-engine',
  'saleroom',
  'search',
  'seller-relations',
  'seller-success',
  'selling',
  'services',
  'shipping-desk',
  'sourcing',
  'staff',
  'records',
  'stores',
  'studio',
  'sustainability',
  'treasury',
  'trust-safety',
  'venues',
  'warehouse',
  'wholesale',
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
    // `npm run libraries` checks that the server code of an area only uses the rules of its own.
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
    ],
  })),

  // What it is for.
  { sourceTag: 'type:app', onlyDependOnLibsWithTags: ['type:*'] },
  // A domain is a library with parts of several types. `npm run libraries`
  // checks what those parts use.
  { sourceTag: 'type:domain', onlyDependOnLibsWithTags: ['type:*'] },
  ...Object.entries(MAY_USE).map(([type, types]) => ({
    sourceTag: `type:${type}`,
    onlyDependOnLibsWithTags: tags('type', [...types, 'domain']),
    ...(type === 'ui'
      ? { bannedExternalImports: ['@angular/common/http'] }
      : {}),
  })),
  // Only `account` signs people in; everyone else asks `session` and `permissions`.
  ...AREAS.filter((area) => area !== 'account').map((area) => ({
    allSourceTags: ['layer:area', `scope:${area}`],
    notDependOnLibsWithTags: ['mechanism:authentication'],
  })),
  {
    sourceTag: 'layer:entities',
    notDependOnLibsWithTags: ['mechanism:authentication'],
  },
];

const rules = [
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
          allow: ['^.*/eslint(\\.base)?\\.config\\.[cm]?[jt]s$'],
          // Parts of a library import each other by path. `npm run libraries` checks them.
          allowCircularSelfDependency: true,
          banTransitiveDependencies: true,
          // A domain has parts that load later and parts that don't.
          checkDynamicDependenciesExceptions: ['.*'],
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

const selectors = (prefix, files) => ({
  files,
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

/** What the selectors of a folder of `libs/` start with. */
const FOLDERS = readdirSync(new URL('libs', import.meta.url), {
  withFileTypes: true,
})
  .filter((entry) => entry.isDirectory())
  .map(({ name }) => selectors(prefixOf(name), [`libs/${name}/**/*.ts`]));

export default [
  ...nx.configs['flat/angular'],
  ...nx.configs['flat/angular-template'],
  ...rules,
  ...FOLDERS,
  selectors('mkt', ['apps/**/*.ts']),
  {
    // Sources and the server know secrets, so they may never reach the browser.
    files: ['apps/marketplace/src/app/**/*.ts', 'apps/marketplace/src/main.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: [
                '@marketplace/sources/*',
                '@marketplace/server/*',
                '@marketplace/*/server',
              ],
              message: 'This runs on the server only. Ask our API instead.',
            },
          ],
        },
      ],
    },
  },
];
