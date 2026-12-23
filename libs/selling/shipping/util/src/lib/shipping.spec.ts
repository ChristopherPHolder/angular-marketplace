import {
  ParcelLabel,
  dropsOf,
  labelDocuments,
  labelProblem,
} from './parcel-labels';
import {
  ShippingProfile,
  profileProblem,
  shippingFor,
  withProfile,
} from './shipping-profiles';

const label: ParcelLabel = {
  shipmentId: 'demo:1',
  orderId: 'demo:2',
  orderNumber: '1042',
  carrier: 'Pellworth Post',
  trackingCode: 'HH1042',
  sender: { name: 'Ben’s Shop', address: ['Quay 2'] },
  receiver: { name: 'Ada', address: ['Elm Street 1'] },
  weight: 5,
  parcels: 1,
};
const profile: ShippingProfile = {
  id: 'small',
  name: 'Small parcels',
  readyInDays: 1,
  freeFrom: 50,
  regions: [{ region: 'home', shipping: 4, fromDays: 1, toDays: 3 }],
};

describe('parcel labels', () => {
  it('makes one for each parcel, with a code of its own', () => {
    expect(
      labelDocuments({ ...label, parcels: 2 }, (weight) => `${weight} kg`),
    ).toMatchObject([
      { trackingCode: 'HH1042-1', weight: '2.5 kg', parcel: { number: 1 } },
      { trackingCode: 'HH1042-2', weight: '2.5 kg', parcel: { number: 2 } },
    ]);
  });

  it.each([
    ['nothing on the scale', { weight: 0 }, /scale/],
    ['too much for one person', { weight: 60 }, /heavy/],
    ['half a parcel', { parcels: 0.5 }, /one parcel/],
  ])('stops at %s', (_, changes, problem) => {
    expect(labelProblem({ ...label, ...changes })).toMatch(problem);
  });

  it('lets two parcels share what is too heavy for one', () => {
    expect(labelProblem({ ...label, weight: 60, parcels: 2 })).toBeUndefined();
  });

  it('counts what goes to which carrier', () => {
    expect(
      dropsOf([label, { ...label, carrier: 'Heavy Haul' }, label]),
    ).toEqual([
      { carrier: 'Heavy Haul', parcels: 1, weight: 5 },
      { carrier: 'Pellworth Post', parcels: 2, weight: 10 },
    ]);
  });
});

describe('shipping profiles', () => {
  it('adds the days it takes to pack', () => {
    expect(shippingFor(profile, 'home', 20)).toEqual({
      price: 4,
      fromDays: 2,
      toDays: 4,
    });
  });

  it('is free from an amount on, and nothing where it doesn’t go', () => {
    expect(shippingFor(profile, 'home', 50)?.price).toBe(0);
    expect(shippingFor(profile, 'world', 50)).toBeUndefined();
  });

  it.each([
    ['no name', { name: ' ' }],
    ['a name twice', { id: 'other', name: 'small PARCELS' }],
    ['nowhere to go', { regions: [] }],
    [
      'days the wrong way round',
      { regions: [{ region: 'home', shipping: 1, fromDays: 5, toDays: 2 }] },
    ],
  ])('says what is wrong with %s', (_, changes) => {
    expect(profileProblem({ ...profile, ...changes }, [profile])).toEqual(
      expect.any(String),
    );
  });

  it('changes the one there is instead of adding it again', () => {
    expect(
      withProfile([profile], { ...profile, name: 'Letters' }),
    ).toHaveLength(1);
  });
});
