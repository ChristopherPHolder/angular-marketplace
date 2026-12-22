import { angularConfig } from '../../eslint.config.mjs';

export default [
  ...angularConfig('mkt'),
  {
    // Sources and the server know secrets, so they may never reach the browser.
    files: ['src/app/**/*.ts', 'src/main.ts'],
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
