import { PriceZone } from '@marketplace/entities/venue-event/model';
import { newZone } from './new-zones';
import { zoneProblems } from './zone-problems';

const FRONT: PriceZone = {
  ...newZone([], 'Front', { amount: 40, currency: 'EUR' }),
  places: ['A'],
};

describe(zoneProblems, () => {
  it('has nothing to say about good prices', () => {
    expect(zoneProblems([FRONT])).toEqual([]);
  });

  it.each([
    ['without a name', { name: ' ' }, 'It needs a name'],
    [
      'with a reduced price that isn’t lower',
      { reduced: { amount: 40, currency: 'EUR' } },
      'The reduced price isn’t lower',
    ],
  ])('stops one %s', (_, changes, text) => {
    expect(zoneProblems([{ ...FRONT, ...changes }])).toEqual([
      { zoneId: 'zone-1', text, isSerious: true },
    ]);
  });

  it('stops two with the same name', () => {
    const same = { ...FRONT, id: 'zone-2', name: 'front ' };

    expect(zoneProblems([FRONT, same]).map(({ zoneId }) => zoneId)).toEqual([
      'zone-2',
    ]);
  });

  it('only points out one that no place has', () => {
    expect(zoneProblems([{ ...FRONT, places: [] }])).toEqual([
      expect.objectContaining({ isSerious: false }),
    ]);
  });
});
