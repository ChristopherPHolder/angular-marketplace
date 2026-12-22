import { OF_THE_LISTING, Slots } from '@marketplace/core/configuration/util';
import { Spot, addWidget, canMove, duplicate, move, remove } from './spots';

const PAGE = slotsOf({
  main: ['a b c', 'd'],
  side: ['e'],
});

describe('moving things on a page', () => {
  it.each<[string, Spot, Spot, Record<string, string[]>]>([
    [
      'down in its group',
      at('main', 0, 0),
      at('main', 0, 2),
      { main: ['b a c', 'd'], side: ['e'] },
    ],
    [
      'up in its group',
      at('main', 0, 2),
      at('main', 0, 0),
      { main: ['c a b', 'd'], side: ['e'] },
    ],
    [
      'to another place',
      at('main', 0, 1),
      at('side', 0, 1),
      { main: ['a c', 'd'], side: ['e b'] },
    ],
    [
      'to a group of its own',
      at('main', 0, 0),
      at('main', 0),
      { main: ['a', 'b c', 'd'], side: ['e'] },
    ],
    [
      'out of a group nobody needs then',
      at('main', 1, 0),
      at('main', 0, 0),
      { main: ['d a b c'], side: ['e'] },
    ],
    [
      'with its whole group',
      at('main', 1),
      at('main', 0),
      { main: ['d', 'a b c'], side: ['e'] },
    ],
    [
      'with its group to another place',
      at('main', 0),
      at('side', 1),
      { main: ['d'], side: ['e', 'a b c'] },
    ],
    [
      'to a place with nothing in it',
      at('side', 0, 0),
      at('hero', 0),
      { main: ['a b c', 'd'], side: [], hero: ['e'] },
    ],
  ])('moves a widget %s', (_, from, to, after) => {
    expect(move(PAGE, from, to)).toEqual(slotsOf(after));
  });

  it.each<[Spot, Spot]>([
    [at('main', 0, 1), at('main', 0, 1)],
    [at('main', 0, 1), at('main', 0, 2)],
    [at('main', 1), at('main', 2)],
    // It has the group to itself already.
    [at('main', 1, 0), at('main', 1)],
    // A group doesn't go into another one.
    [at('main', 1), at('main', 0, 1)],
  ])('has no use for moving %j to %j', (from, to) => {
    expect(canMove(PAGE, from, to)).toBe(false);
    expect(move(PAGE, from, to)).toBe(PAGE);
  });

  it('puts nothing where the kind of listing adds its own', () => {
    const page: Slots = {
      ...PAGE,
      side: [{ arrange: OF_THE_LISTING, widgets: [] }],
    };

    expect(canMove(page, at('main', 0, 0), at('side', 0, 0))).toBe(false);
    expect(canMove(page, at('side', 0), at('main', 0))).toBe(true);
  });

  it('adds, repeats and removes', () => {
    const added = addWidget(PAGE, at('extra', 0), { widget: 'x' });
    expect(added['extra']).toEqual(slotsOf({ extra: ['x'] })['extra']);

    expect(duplicate(PAGE, at('main', 0, 1))).toEqual(
      slotsOf({ main: ['a b b c', 'd'], side: ['e'] }),
    );
    expect(duplicate(PAGE, at('side', 0))).toEqual(
      slotsOf({ main: ['a b c', 'd'], side: ['e', 'e'] }),
    );
    expect(remove(PAGE, at('main', 0))).toEqual(
      slotsOf({ main: ['d'], side: ['e'] }),
    );
  });
});

function at(slot: string, section: number, index?: number): Spot {
  return index === undefined ? { slot, section } : { slot, section, index };
}

/** `{ main: ['a b'] }` is one group with two widgets in `main`. */
function slotsOf(groups: Readonly<Record<string, readonly string[]>>): Slots {
  return Object.fromEntries(
    Object.entries(groups).map(([slot, sections]) => [
      slot,
      sections.map((widgets) => ({
        arrange: 'stack',
        widgets: widgets.split(' ').map((widget) => ({ widget })),
      })),
    ]),
  );
}
