import type { ShippingProfile } from '@marketplace/selling/shipping/util';

/** What everybody starts with, so that the first listing needs no homework. */
export const FIRST_PROFILES: readonly ShippingProfile[] = [
  {
    id: 'standard',
    name: 'Usual parcel',
    readyInDays: 1,
    regions: [
      { region: 'home', shipping: 4.9, fromDays: 1, toDays: 3 },
      { region: 'neighbours', shipping: 9.9, fromDays: 2, toDays: 5 },
    ],
  },
];
