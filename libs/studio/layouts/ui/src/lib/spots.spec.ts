import {
  OF_THE_LISTING,
  Section,
  Slots,
} from '@marketplace/core/configuration/util';
import {
  Spot,
  addWidget,
  canMove,
  duplicate,
  move,
  remove,
  replaceGroup,
} from './spots';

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

/** `at('main', [1, 0], 2)` is a widget in the first group inside of the second. */
function at(slot: string, group: number | number[], index?: number): Spot {
  const path = [group].flat();
  return index === undefined ? { slot, path } : { slot, path, index };
}

describe('groups inside of others', () => {
  const NESTED: Slots = {
    main: [group('a b', group('c'), group('d e', group('f'))), group('g')],
  };

  it.each<[string, Spot, Spot, Section[]]>([
    [
      'a widget into one of them',
      at('main', 1, 0),
      at('main', [0, 0], 1),
      [group('a b', group('c g'), group('d e', group('f')))],
    ],
    [
      'a widget out of one, which goes when it was the last',
      at('main', [0, 0], 0),
      at('main', 0, 0),
      [group('c a b', group('d e', group('f'))), group('g')],
    ],
    [
      'a group into another one',
      at('main', 1),
      at('main', [0, 1]),
      [group('a b', group('c'), group('g'), group('d e', group('f')))],
    ],
    [
      'a group out again, with what is in it',
      at('main', [0, 1]),
      at('main', 2),
      [group('a b', group('c')), group('g'), group('d e', group('f'))],
    ],
    [
      'a widget to a group of its own inside',
      at('main', 0, 1),
      at('main', [0, 0]),
      [
        group('a', group('b'), group('c'), group('d e', group('f'))),
        group('g'),
      ],
    ],
  ])('moves %s', (_, from, to, main) => {
    expect(move(NESTED, from, to)).toEqual({ main });
  });

  it('never puts a group into itself, or deeper than people can follow', () => {
    expect(canMove(NESTED, at('main', 0), at('main', [0, 1, 0]))).toBe(false);
    // Three of them inside each other don't fit into two others.
    expect(canMove(NESTED, at('main', 0), at('main', [1, 0]))).toBe(true);
    const deep = { ...NESTED, side: [group('x', group('y', group('z')))] };
    expect(canMove(deep, at('main', 0), at('side', [0, 0, 1]))).toBe(false);
    expect(canMove(deep, at('main', 1), at('side', [0, 0, 1]))).toBe(true);
  });

  it('adds, repeats and removes there too, and forgets what is empty', () => {
    const one: Slots = { main: [group('a', group('b'))] };

    expect(
      addWidget(one, at('main', [0, 0, 0]), { widget: 'c' })['main'],
    ).toEqual([group('a', group('b', group('c')))]);
    expect(duplicate(one, at('main', [0, 0]))['main']).toEqual([
      group('a', group('b'), group('b')),
    ]);
    expect(remove(one, at('main', [0, 0]))['main']).toEqual([group('a')]);
    const named = { ...group('b'), label: undefined };
    expect(
      Object.keys(replaceGroup(one, at('main', 0), named)['main'][0]),
    ).not.toContain('label');
  });
});

function group(widgets: string, ...sections: Section[]): Section {
  return {
    arrange: 'stack',
    widgets: widgets.split(' ').map((widget) => ({ widget })),
    ...(sections.length && { sections }),
  };
}

/** `{ main: ['a b'] }` is one group with two widgets in `main`. */
function slotsOf(groups: Readonly<Record<string, readonly string[]>>): Slots {
  return Object.fromEntries(
    Object.entries(groups).map(([slot, sections]) => [
      slot,
      sections.map((widgets) => group(widgets)),
    ]),
  );
}
