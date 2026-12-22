import { NO_LINES } from '@marketplace/product/basics/util';
import { whatItAsks } from './what-it-asks';

describe(whatItAsks, () => {
  it('reads why, and what works without', () => {
    const asked = whatItAsks(
      {
        columns: [
          { name: 'what', label: 'What', type: 'text' },
          { name: 'why', label: 'Why', type: 'text' },
          { name: 'must', label: 'Needed', type: 'yes-no' },
        ],
        lines: [
          { what: 'A fence', why: 'It jumps', must: 'yes' },
          { what: 'A second one', why: '', must: 'no' },
        ],
      },
      [],
      [],
    );

    expect(asked).toEqual([
      { name: 'A fence', why: 'It jumps', isOptional: false },
      { name: 'A second one', why: '', isOptional: true },
    ]);
  });

  it('asks once for what seller and market both want', () => {
    const asked = whatItAsks(
      NO_LINES,
      ['Good shoes', 'A map'],
      [
        { name: 'A map', why: 'There is no signal' },
        { name: '', why: '' },
        { name: 'Insurance', why: '' },
      ],
    );

    expect(asked.map(({ name }) => name)).toEqual([
      'Good shoes',
      'A map',
      'Insurance',
    ]);
  });
});
