import { readSlots } from './read-slots';

describe(readSlots, () => {
  it('leaves out a section or widget nobody can draw, and keeps the rest', () => {
    const good = { arrange: 'stack', widgets: [{ widget: 'a/a/one' }] };

    expect(
      readSlots({
        main: [
          good,
          'stack',
          { widgets: [] },
          { arrange: 'stack', widgets: [null, { widget: 'a/a/one' }] },
        ],
        side: 'stack',
      }),
    ).toEqual({ main: [good, good] });
  });

  it('reads what is inside of a section, but not without end', () => {
    const endless: Record<string, unknown> = { arrange: 'stack', widgets: [] };
    endless['sections'] = [endless, { widgets: [] }];

    const depth = (sections: ReturnType<typeof readSlots>[string]): number =>
      sections.length ? 1 + depth(sections[0].sections ?? []) : 0;
    expect(depth(readSlots({ main: [endless] })['main'])).toBe(4);
  });

  it('shows nobody what has a condition it does not understand', () => {
    const placed = (when: unknown) =>
      readSlots({
        main: [{ arrange: 'stack', widgets: [{ widget: 'a/a/one', when }] }],
      })['main'][0].widgets.length;

    expect(placed({ signedIn: true, from: '2026-03-01' })).toBe(1);
    expect(placed({ weather: 'rain' })).toBe(0);
    expect(placed({ until: 'soon' })).toBe(0);
    expect(placed('signed in')).toBe(0);
  });

  it('leaves out something that stands in for a widget and is none', () => {
    const slots = {
      main: [
        {
          arrange: 'stack',
          widgets: [{ widget: 'a/a/one', fallback: { widget: 7 } }],
        },
      ],
    };

    expect(readSlots(slots)['main'][0].widgets).toEqual([
      { widget: 'a/a/one' },
    ]);
  });
});
