import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { PresetsStore } from '@marketplace/studio/presets/data-access';

/** Whole looks to start from. */
export const routes = pagesOf(
  {
    domain: 'studio/presets',
    access: 'permission',
    isAlwaysOn: true,
    store: PresetsStore,
  },
  [
    {
      page: 'own',
      name: 'presets',
      title: 'Presets',
      load: async () =>
        (await import('@marketplace/studio/presets/feature-presets'))
          .PresetsPage,
    },
    {
      page: 'settings',
      name: 'preset-editor',
      title: 'Preset editor',
      intro: 'What a market gets when it picks this.',
      submit: 'Save the preset',
      done: 'Saved. Markets that use it see it in their next draft.',
      steps: [
        {
          name: 'Preset',
          schema: {
            fields: [
              {
                name: 'name',
                label: 'Name',
                type: 'text',
                required: true,
                autocomplete: 'name',
              },
              { name: 'made', label: 'Made for', type: 'long-text' },
              {
                name: 'theme',
                label: 'Theme',
                type: 'choice',
                required: true,
                options: toOptions(['Harbour', 'Orchard', 'Ledger']),
              },
              {
                name: 'frame',
                label: 'Frame',
                type: 'choice',
                options: toOptions(['Classic', 'App', 'Magazine', 'Minimal']),
              },
            ],
          },
        },
      ],
    },
  ],
);
