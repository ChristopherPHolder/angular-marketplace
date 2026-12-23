import type { DemoStart } from '@marketplace/sources/demo/connection';
import {
  type Chance,
  WORLD_APPS,
  draw,
  drawLogo,
} from '@marketplace/sources/made-up/world';
import type { App } from '@marketplace/entities/app/model';

/** Without what is worked out each time: names that follow from the rest. */
export type AppRecord = Omit<App, 'developerName'>;

/** Those that aren't in the store. */
const STATUS: Partial<
  Record<number, 'draft' | 'review' | 'rejected' | 'paused'>
> = { 8: 'review', 10: 'review', 12: 'draft', 13: 'rejected', 14: 'paused' };
const DEVELOPERS = ['demo:2', 'demo:12', 'demo:21', 'demo:33'];
const NOTES = [
  'Faster',
  'Works with returns',
  'Speaks German',
  'A calmer look',
  'Fewer clicks',
];

/** Apps on the first day, the same ones every time the server starts. */
export function makeApps(
  demo: DemoStart,
  chance: Chance,
): readonly AppRecord[] {
  return WORLD_APPS.map(({ price, ...app }, index) => {
    const status = STATUS[index] ?? 'live';
    const slug = app.name.toLowerCase().replace(/ /g, '-');
    const version =
      status === 'live' || status === 'paused' ? chance.between(1, 6) : 0;
    const isOut = version > 0;
    return {
      ...app,
      status,
      description: `${app.summary}. Made for people who sell every day and have better things to do. Set up in five minutes, and you can take it out again at any time.`,
      logo: drawLogo(app.name, (index * 67) % 360),
      pictures: [
        draw({ motif: 'screen', hue: (index * 67) % 360, alt: app.name }),
      ],
      developerId: DEVELOPERS[index % DEVELOPERS.length],
      pricing:
        price === undefined
          ? ('free' as const)
          : app.category === 'shipping'
            ? ('usage' as const)
            : ('monthly' as const),
      price: price === undefined ? undefined : demo.money(price),
      website: `https://${slug}.invalid`,
      privacyAddress:
        status === 'rejected' ? undefined : `https://${slug}.invalid/privacy`,
      supportEmail: `help@${slug}.invalid`,
      version,
      versions: count(version, (number) => ({
        number,
        note: number === 1 ? 'The first one' : chance.pick(NOTES),
        // The last version of every third app wants one thing more than the one before.
        permissions:
          number === version && index % 3 === 0
            ? app.permissions
            : app.permissions.slice(
                0,
                Math.max(1, app.permissions.length - (index % 3 === 0 ? 1 : 0)),
              ),
        publishedAt: demo.at(-(version - number + 1) * 41),
      })),
      installs: isOut ? Math.round(chance.mostlyLow(20, 3_800)) : 0,
      rating: isOut ? chance.pick([3.8, 4.2, 4.4, 4.6, 4.8]) : 0,
      reviews: isOut ? chance.between(6, 280) : 0,
      reviewNote:
        status === 'rejected' ? 'The privacy notice is missing.' : undefined,
      updatedAt: demo.at(-chance.between(1, 60)),
    };
  });
}

const count = <T>(length: number, make: (number: number) => T): readonly T[] =>
  Array.from({ length }, (_, index) => make(index + 1));
