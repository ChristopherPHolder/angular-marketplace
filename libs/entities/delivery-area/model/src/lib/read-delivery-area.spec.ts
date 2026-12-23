import { readDeliveryArea } from './read-delivery-area';
import {
  deliveryAreaWords,
  selectDeliveryAreas,
} from './select-delivery-areas';
import type { DeliveryArea } from './delivery-area';

const deliveryArea: DeliveryArea = {
  id: 'demo:1',
  status: 'active',
  name: 'Old town',
  postalCodes: ['10200'],
  fee: { amount: 3, currency: 'EUR' },
  leadDays: 1,
  weekdays: ['Monday'],
  sameDay: false,
};

describe(readDeliveryArea, () => {
  it('reads what we send, and nothing else', () => {
    expect(readDeliveryArea({ ...deliveryArea, surprise: true })).toEqual(
      deliveryArea,
    );
  });

  it('refuses it without name', () => {
    expect(
      readDeliveryArea({ ...deliveryArea, name: undefined }),
    ).toBeUndefined();
    expect(
      readDeliveryArea({ ...deliveryArea, status: 'made-up' }),
    ).toBeUndefined();
    expect(readDeliveryArea('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readDeliveryArea({ ...deliveryArea, freeFrom: Symbol() })).toEqual(
      deliveryArea,
    );
  });
});

describe(selectDeliveryAreas, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({
      ...deliveryArea,
      id: `demo:${id}`,
    }));
    const all = [deliveryArea, ...others];

    expect(deliveryAreaWords(deliveryArea)).toContain('Old town');
    expect(
      selectDeliveryAreas(all, { text: 'old', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(
      selectDeliveryAreas(all, { filters: { id: 'demo:3' } }).items,
    ).toEqual([others[1]]);
    expect(selectDeliveryAreas(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
