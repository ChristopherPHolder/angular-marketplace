import { pagesOf } from '@marketplace/core/kinds/feature';

/** Selling where people stand in front of you. */
export const routes = pagesOf(
  { domain: 'venues/box-office', access: 'permission' },
  [
    {
      page: 'own',
      name: 'box-office',
      title: 'Box office',
      load: async () =>
        (await import('@marketplace/venues/box-office/feature-box-office'))
          .BoxOfficePage,
    },
    {
      page: 'own',
      name: 'sell-at-the-door',
      title: 'Sell at the door',
      needsId: true,
      load: async () =>
        (
          await import(
            '@marketplace/venues/box-office/feature-sell-at-the-door'
          )
        ).SellAtTheDoorPage,
    },
  ],
);
