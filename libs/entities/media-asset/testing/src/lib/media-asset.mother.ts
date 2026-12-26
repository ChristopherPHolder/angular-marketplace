import {
  between,
  daysFromStart,
  drawing,
  motherOf,
  numbered,
  pick,
  someOf,
} from '@marketplace/core/kinds/testing';

import type { MediaAsset } from '@marketplace/entities/media-asset/model';

/** Believable files, the same every time. In a list every one is different. */
export const mediaAssetMother = motherOf<MediaAsset>((n) => ({
  id: `demo:${n + 1}`,
  status: pick(['ready', 'processing', 'rejected', 'archived'] as const, n),
  name: numbered(['front.jpg', 'detail-2.jpg', 'opening-hours.pdf'], n),
  kind: pick(['image', 'video', 'document', 'audio', 'model'] as const, n),
  picture: n % 4 === 3 ? undefined : drawing(n),
  original: n % 4 === 3 ? undefined : drawing(n),
  address: pick(['/media/front.jpg'], n),
  alt:
    n % 4 === 3
      ? undefined
      : pick(['Seen from the front', 'A close look at the surface'], n),
  credit: n % 4 === 3 ? undefined : pick(['Studio Fennel', 'Milo Brandt'], n),
  folder: pick(['Products', 'Guides', 'Banners'], n),
  tags: someOf(['front', 'detail', 'outdoor', 'team'], n),
  bytes: between(20000, 6000000, n),
  seconds: n % 4 === 3 ? undefined : between(5, 300, n),
  clipStart: n % 4 === 3 ? undefined : between(1, 9, n),
  clipEnd: n % 4 === 3 ? undefined : between(1, 9, n),
  ownerId: `demo:${(n % 7) + 1}`,
  ownerName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
  uploadedAt: daysFromStart(between(-400, 0, n)),
}));
