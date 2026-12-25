import { pagesOf } from '@marketplace/core/kinds/feature';
import { MediaStore } from '@marketplace/listing/media/data-access';
import { MEDIA_ASSET_VIEWS } from '@marketplace/entities/media-asset/ui';

/** Pictures, videos and all-round views. */
export const routes = pagesOf(
  {
    domain: 'listing/media',
    isAlwaysOn: true,
    store: MediaStore,
    views: MEDIA_ASSET_VIEWS,
    isOnShow: true,
  },
  [
    {
      page: 'overview',
      name: 'full-screen-gallery',
      title: 'Full-screen gallery',
      intro: 'Every picture and video, as large as your screen.',
    },
  ],
);
