import { readAddress } from './read-address';
import { addressWords, selectAddresses } from './select-addresses';
import type { Address } from './address';

const address: Address = {
  id: 'demo:1',
  label: 'Home',
  userId: 'demo:1',
  userName: 'Somebody',
  recipient: 'Ada Field',
  street: '12 Harbour Street',
  postalCode: '10200',
  city: 'Eastmere',
  country: 'AT',
  use: 'delivery',
  preferred: false,
};

describe(readAddress, () => {
  it('reads what we send, and nothing else', () => {
    expect(readAddress({ ...address, surprise: true })).toEqual(address);
  });

  it('refuses it without label', () => {
    expect(readAddress({ ...address, label: undefined })).toBeUndefined();

    expect(readAddress('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readAddress({ ...address, extra: Symbol() })).toEqual(address);
  });
});

describe(selectAddresses, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...address, id: `demo:${id}` }));
    const all = [address, ...others];

    expect(addressWords(address)).toContain('Home');
    expect(
      selectAddresses(all, { text: 'home', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectAddresses(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectAddresses(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
