import { pagesOf } from '@marketplace/core/kinds/feature';
import { BrandKitStore } from '@marketplace/marketing/brand-kit/data-access';
import { MEDIA_ASSET_VIEWS } from '@marketplace/entities/media-asset/ui';

/** Logos, colours and pictures everyone should use. */
export const routes = pagesOf(
  {
    domain: 'marketing/brand-kit',
    access: 'permission',
    store: BrandKitStore,
    views: MEDIA_ASSET_VIEWS,
  },
  [
    {
      page: 'overview',
      name: 'brand-kit',
      title: 'Brand kit',
      intro: 'The files that are cleared for use.',
      always: { folder: 'brand' },
      notes: [
        {
          heading: 'Use these',
          text: 'Never pull a logo from a website. Take it from here, so it is always the current one.',
        },
      ],
    },
    {
      page: 'detail',
      name: 'brand-guidelines',
      title: 'Brand guidelines',
    },
  ],
);
