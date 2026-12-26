import type { DemoStart } from '@marketplace/sources/demo/connection';
import { type Chance } from '@marketplace/sources/made-up/world';
import type { LiveShow } from '@marketplace/entities/live-show/model';

/** Without what is worked out each time: names that follow from the rest. */
export type LiveShowRecord = Omit<LiveShow, 'userName'>;

const TITLES = [
  'Lamps from the attic',
  'Saturday bicycle sale',
  'Ask the restorer',
  'Fresh from the workshop',
];

/** Live shows on the first day, the same ones every time the server starts. */
export function makeLiveShows(
  demo: DemoStart,
  chance: Chance,
): readonly LiveShowRecord[] {
  return count(72, (number) => {
    const day = chance.between(-40, 25);
    const status = number <= 2 ? 'live' : day < 0 ? 'ended' : 'scheduled';
    return {
      id: `demo:${number}`,
      status,
      title: `${chance.pick(TITLES)} #${number}`,
      description: chance.happens(0.7)
        ? 'New finds, shown one by one.'
        : undefined,
      userId: demo.world.people[(number * 3) % 40].id,
      startsAt:
        status === 'live'
          ? demo.at(-0.01)
          : demo.atHour(16 + (number % 5), day || 1),
      minutes: chance.between(2, 8) * 15,
      listingIds: count(
        chance.between(1, 5),
        () => chance.pick(demo.world.listings).id,
      ),
      chat: chance.happens(0.85),
      viewers: status === 'scheduled' ? 0 : chance.between(5, 900),
    };
  });
}

const count = <T>(length: number, make: (number: number) => T): readonly T[] =>
  Array.from({ length }, (_, index) => make(index + 1));
