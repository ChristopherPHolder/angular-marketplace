import type { Address } from './address';
import { addressLines, addressTitle, isSameAddress } from './address-rules';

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
const create = (changes: Partial<Address> = {}): Address => ({
  ...address,
  ...changes,
});

describe('the rules of an address', () => {
  it('has a readable title', () => {
    expect(addressTitle(create())).toBe('12 Harbour Street, Eastmere');
  });

  it('is written like on a parcel', () => {
    expect(addressLines(create({ extra: ' ' }))).toEqual([
      'Ada Field',
      '12 Harbour Street',
      '10200 Eastmere',
      'AT',
    ]);
  });

  it('notices the same door under another name', () => {
    const again = create({
      id: 'demo:2',
      label: 'Grandma',
      street: '12 harbour  street',
    });

    expect(isSameAddress(create(), again)).toBe(true);
    expect(isSameAddress(create(), create({ extra: 'Door 7' }))).toBe(false);
  });
});
