import { readCarrier } from './read-carrier';
import { carrierWords, selectCarriers } from './select-carriers';
import type { Carrier } from './carrier';

const carrier: Carrier = {
  id: 'demo:1',
  status: 'setup',
  name: 'Harbour Parcel',
  code: 'HBP',
  services: ['Standard'],
  countries: ['AT'],
  maxWeight: 10,
  onTime: 80,
  tracking: false,
};

describe(readCarrier, () => {
  it('reads what we send, and nothing else', () => {
    expect(readCarrier({ ...carrier, surprise: true })).toEqual(carrier);
  });

  it('refuses it without name', () => {
    expect(readCarrier({ ...carrier, name: undefined })).toBeUndefined();
    expect(readCarrier({ ...carrier, status: 'made-up' })).toBeUndefined();
    expect(readCarrier('a text')).toBeUndefined();
  });
});

describe(selectCarriers, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...carrier, id: `demo:${id}` }));
    const all = [carrier, ...others];

    expect(carrierWords(carrier)).toContain('Harbour Parcel');
    expect(
      selectCarriers(all, { text: 'harbour', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectCarriers(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectCarriers(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
