import { angularConfig } from '../../eslint.config.mjs';

export default [
  ...angularConfig('mkt'),
  {
    // Sources need secret keys, so they may never reach the browser.
    files: ['src/app/**/*.ts', 'src/main.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['@marketplace/sources/*'],
              message: 'Sources run on the server only. Ask our API instead.',
            },
          ],
        },
      ],
    },
  },
];
