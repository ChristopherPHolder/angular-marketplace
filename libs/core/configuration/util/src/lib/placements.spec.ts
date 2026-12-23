import { Slots } from './market-configuration';
import { placementsIn, sectionsIn } from './placements';

const SLOTS: Slots = {
  main: [
    {
      arrange: 'tabs',
      widgets: [{ widget: 'a/a/one', fallback: { widget: 'a/a/instead' } }],
      sections: [{ arrange: 'columns', widgets: [{ widget: 'a/a/two' }] }],
    },
  ],
  side: [{ arrange: 'stack', widgets: [{ widget: 'a/a/three' }] }],
};

describe(sectionsIn, () => {
  it('finds sections inside of others', () => {
    expect(sectionsIn(SLOTS).map(({ arrange }) => arrange)).toEqual([
      'tabs',
      'columns',
      'stack',
    ]);
  });
});

describe(placementsIn, () => {
  it('finds every widget, also one that stands in for another', () => {
    expect(placementsIn(SLOTS).map(({ widget }) => widget)).toEqual([
      'a/a/one',
      'a/a/instead',
      'a/a/two',
      'a/a/three',
    ]);
  });
});
