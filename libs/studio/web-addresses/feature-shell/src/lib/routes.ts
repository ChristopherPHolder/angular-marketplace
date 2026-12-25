import { pagesOf } from '@marketplace/core/kinds/feature';
import { WebAddressesStore } from '@marketplace/studio/web-addresses/data-access';

/** Where a market lives. */
export const routes = pagesOf(
  {
    domain: 'studio/web-addresses',
    access: 'permission',
    isAlwaysOn: true,
    store: WebAddressesStore,
  },
  [
    {
      page: 'own-list',
      name: 'web-addresses',
      title: 'Web addresses',
      intro: 'The addresses people type.',
      columns: [
        { name: 'address', label: 'Address', type: 'text' },
        { name: 'market', label: 'Market', type: 'text' },
        { name: 'certificateUntil', label: 'Certificate until', type: 'date' },
        { name: 'mainOne', label: 'Main one', type: 'yes' },
      ],
    },
  ],
);
