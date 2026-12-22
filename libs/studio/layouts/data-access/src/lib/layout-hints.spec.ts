import { OF_THE_LISTING, Slots } from '@marketplace/core/configuration/util';
import { layoutHints } from './layout-hints';

describe(layoutHints, () => {
  it('finds what nobody will see', () => {
    const slots: Slots = {
      main: [
        { arrange: 'stack', widgets: [{ widget: 'gone' }, { widget: 'off' }] },
        { arrange: 'stack', widgets: [] },
        { arrange: OF_THE_LISTING, widgets: [] },
      ],
      margin: [{ arrange: 'stack', widgets: [{ widget: 'gallery' }] }],
    };

    expect(hintsAbout(slots)).toEqual([
      ['{widget} doesn’t exist any more', 'main', 0, 0],
      ['{widget} is hidden, because its module is off', 'main', 0, 1],
      ['A group in {place} is empty', 'main', 1, undefined],
      ['The template has no place called {place}', 'margin', 0, undefined],
    ]);
  });

  it('finds what is there twice, unless it looks different', () => {
    const widgets = [
      { widget: 'gallery' },
      { widget: 'gallery', design: 'grid' },
      { widget: 'gallery', only: 'phone' as const },
      { widget: 'gallery' },
    ];

    expect(hintsAbout({ main: [{ arrange: 'stack', widgets }] })).toEqual([
      ['{widget} is on the page twice, and looks the same', 'main', 0, 3],
    ]);
  });

  const hintsAbout = (slots: Slots) =>
    layoutHints(slots, {
      places: ['main'],
      isKnown: (widget) => widget !== 'gone',
      isOn: (widget) => widget !== 'off',
    }).map(({ text, slot, section, index }) => [text, slot, section, index]);
});
