import type { DemoStart } from '@marketplace/sources/demo/connection';
import { type Chance } from '@marketplace/sources/made-up/world';
import type { MediaAsset } from '@marketplace/entities/media-asset/model';

/** Without what is worked out each time: names that follow from the rest. */
export type MediaAssetRecord = Omit<MediaAsset, 'ownerName'>;

/** The one film the demo has. */
const FILM = { address: '/demo/workshop.mp4', seconds: 24, bytes: 260_497 };

/** Files on the first day, the same ones every time the server starts. */
export function makeMediaAssets(
  demo: DemoStart,
  chance: Chance,
): readonly MediaAssetRecord[] {
  return demo.world.listings
    .slice(0, 120)
    .map(({ title, pictures, sellerId }, index) => {
      const view = index % 3;
      const picture = pictures[view] ?? pictures[0];
      // The one film the demo has, about a few of them.
      const isFilm = index % 24 === 5;
      const words = title.toLowerCase().replace(/[^a-z\d]+/g, '-');
      const name = isFilm ? `${words}-film.mp4` : `${words}-${view + 1}.svg`;
      return {
        id: `demo:${index + 1}`,
        status: chance.weighted({
          ready: 18,
          processing: 1,
          rejected: 1,
          archived: 2,
        }),
        name,
        kind: isFilm ? ('video' as const) : ('image' as const),
        picture,
        address: isFilm ? FILM.address : picture.src,
        seconds: isFilm ? FILM.seconds : undefined,
        alt: picture.alt,
        credit: chance.happens(0.4) ? 'Studio Orrin' : undefined,
        folder: chance.pick(['Products', 'Guides', 'Banners']),
        tags: chance.some(['front', 'detail', 'outdoor', 'studio'], 2),
        bytes: isFilm ? FILM.bytes : picture.src.length,
        ownerId:
          demo.world.sellers.find(({ id }) => id === sellerId)?.userId ??
          'demo:2',
        uploadedAt: demo.at(-chance.mostlyLow(0, 400)),
      };
    });
}
