import {
  OF_THE_LISTING,
  Section,
  Slots,
} from '@marketplace/core/configuration/util';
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
      ['{widget} doesn’t exist any more', 'main', [0], 0],
      ['{widget} is hidden, because its module is off', 'main', [0], 1],
      ['A group in {place} is empty', 'main', [1], undefined],
      ['The template has no place called {place}', 'margin', [0], undefined],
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
      ['{widget} is on the page twice, and looks the same', 'main', [0], 3],
    ]);
  });

  it('looks into groups inside of others, and at who sees something', () => {
    const inside: Section = {
      arrange: 'stack',
      widgets: [
        { widget: 'gallery', when: { signedIn: false, company: true } },
        { widget: 'off', fallback: { widget: 'gallery' } },
      ],
    };
    const over: Section = {
      arrange: 'stack',
      widgets: [{ widget: 'gone' }],
      when: { until: '2026-01-01T00:00:00Z' },
    };
    const tabs = { arrange: 'tabs', widgets: [], sections: [inside, over] };

    expect(hintsAbout({ main: [tabs] })).toEqual([
      ['Nobody sees {widget}', 'main', [0, 0], 0],
      ['Nobody sees one of the groups in {place}', 'main', [0, 1], undefined],
    ]);
  });

  const hintsAbout = (slots: Slots) =>
    layoutHints(slots, {
      places: ['main'],
      now: Date.parse('2026-06-01T00:00:00Z'),
      isKnown: (widget) => widget !== 'gone',
      isOn: (widget) => widget !== 'off',
    }).map(({ text, slot, path, index }) => [text, slot, path, index]);
});
