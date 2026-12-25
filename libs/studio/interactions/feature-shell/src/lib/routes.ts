import { pagesOf } from '@marketplace/core/kinds/feature';

/** How a market reacts. */
export const routes = pagesOf(
  { domain: 'studio/interactions', access: 'permission', isAlwaysOn: true },
  [
    {
      page: 'own',
      name: 'interaction-settings',
      title: 'Interaction settings',
      load: async () =>
        (
          await import(
            '@marketplace/studio/interactions/feature-interaction-settings'
          )
        ).InteractionSettingsPage,
    },
  ],
);
