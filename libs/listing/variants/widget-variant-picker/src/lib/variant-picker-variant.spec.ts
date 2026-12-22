import { Size } from '@marketplace/toolkit/geometry';
import { readVariant } from './variant-picker-variant';

describe(readVariant, () => {
  it('knows what it is, how it looks and how many there are', () => {
    expect(readVariant(['Colour=Moss #6b7d4f; Size=M', '4', '2'])).toEqual({
      id: 'moss-m',
      options: { Colour: 'Moss', Size: 'M' },
      left: 4,
      isAvailable: true,
      image: 1,
      colors: { Moss: '#6b7d4f' },
    });
  });

  it('is sold out when nobody says how many there are', () => {
    expect(readVariant(['Size=M']).isAvailable).toBe(false);
  });
});
