import type { Picture } from '@marketplace/core/media/util';
import type { MediaAsset } from '@marketplace/entities/media-asset/model';

/**
 * Believable files, the same every time. Say only what the test is about:
 * `mediaAssetMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const mediaAssetMother = {
  build: (changes: Partial<MediaAsset> = {}): MediaAsset => ({
    ...create(0),
    ...changes,
  }),
  list: (
    count: number,
    changes: Partial<MediaAsset> = {},
  ): readonly MediaAsset[] =>
    Array.from({ length: count }, (_, n) => ({ ...create(n), ...changes })),
};

/** The day `fixedClock()` starts on. */
const START = Date.parse('2026-03-09T12:00:00Z');

const daysFromStart = (days: number) =>
  new Date(START + days * 86_400_000).toISOString();

const pick = <T>(all: readonly T[], n: number): T => all[n % all.length];

/** Every one gets a name of its own: a second "Comet" is "Comet 2". */
const numbered = (all: readonly string[], n: number) =>
  n < all.length ? all[n] : `${pick(all, n)} ${Math.floor(n / all.length) + 1}`;

const someOf = (all: readonly string[], n: number) =>
  all.filter((_, index) => (index + n) % 2 === 0);

/** Spread over the whole range, and the same every time. */
const between = (low: number, high: number, n: number, digits = 0) =>
  Number((low + (high - low) * ((0.37 + n * 0.618) % 1)).toFixed(digits));

/** Two shapes, so nothing has to be loaded. */
const drawing = (n: number): Picture => ({
  src: `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 6"><path fill="hsl(${(n * 47) % 360} 40% 75%)" d="M0 0h8v6H0z"/><circle cx="4" cy="3" r="${1 + (n % 3) / 2}" fill="hsl(${(n * 47 + 180) % 360} 40% 40%)"/></svg>`,
  )}`,
  alt: `Drawing ${n + 1}`,
  width: 800,
  height: 600,
});

function create(n: number): MediaAsset {
  return {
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
  };
}
