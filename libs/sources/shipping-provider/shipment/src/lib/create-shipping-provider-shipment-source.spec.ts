import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createShippingProviderConnection } from '@marketplace/sources/shipping-provider/connection';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createShippingProviderShipmentSource } from './create-shipping-provider-shipment-source';
import { fromShipment, toShipment } from './to-shipment';

const theirs = {
  id: '7',
  Status: 'InTransit',
  TrackingCode: 'TR 4410 220',
  Reference: 'demo:7',
  ReferenceText: 'A name',
  CarrierName: 'Swift Parcel',
  Direction: 'Return',
  PickupRef: 'demo:7',
  PickupAddress: 'A name',
  DropOffRef: 'demo:7',
  DropOffAddress: 'A name',
  WeightGrams: 2000,
  Parcels: 2,
  Charge: { amount: '129.50', currency: 'EUR' },
  Scans: [
    {
      Time: '2026-03-09T00:00:00.000Z',
      Depot: 'Eastmere',
      Message: 'Picked up',
    },
  ],
  CollectedAt: '2026-03-09T00:00:00.000Z',
  EstimatedArrival: '2026-03-09T00:00:00.000Z',
} as const;
const ours = {
  id: 'shipping-provider:7',
  status: 'sent',
  trackingNumber: 'TR 4410 220',
  orderId: 'demo:7',
  orderName: 'A name',
  carrier: 'Swift Parcel',
  direction: 'return',
  fromAddressId: 'demo:7',
  fromAddressName: 'A name',
  toAddressId: 'demo:7',
  toAddressName: 'A name',
  weight: 2,
  parcels: 2,
  cost: { amount: 129.5, currency: 'EUR' },
  events: [
    { at: '2026-03-09T00:00:00.000Z', place: 'Eastmere', text: 'Picked up' },
  ],
  sentAt: '2026-03-09T00:00:00.000Z',
  expectedAt: '2026-03-09T00:00:00.000Z',
} as const;

describe(toShipment, () => {
  it('says in our terms what they say in theirs', () => {
    expect(toShipment(theirs)).toEqual(ours);
  });

  it('copes with a word it never heard', () => {
    expect(toShipment({ ...theirs, Status: 'brand-new' }).status).toBe(
      'preparing',
    );
  });
});

describe(fromShipment, () => {
  it('leaves out what they decide themselves', () => {
    expect(fromShipment(ours)).toEqual({
      Status: 'InTransit',
      TrackingCode: 'TR 4410 220',
      Reference: 'demo:7',
      CarrierName: 'Swift Parcel',
      Direction: 'Return',
      PickupRef: 'demo:7',
      DropOffRef: 'demo:7',
      WeightGrams: 2000,
      Parcels: 2,
      Charge: { amount: '129.50', currency: 'EUR' },
      Scans: [
        {
          Time: '2026-03-09T00:00:00.000Z',
          Depot: 'Eastmere',
          Message: 'Picked up',
        },
      ],
      CollectedAt: '2026-03-09T00:00:00.000Z',
      EstimatedArrival: '2026-03-09T00:00:00.000Z',
    });
  });
});

describe(createShippingProviderShipmentSource, () => {
  it('has what is there, under ids that name the source', async () => {
    const { items, total } = await setup().list({ pageSize: 100 });

    expect(total).toBeGreaterThan(4);
    expect(
      items.filter(({ id }) => !id.startsWith('shipping-provider:')),
    ).toEqual([]);
  });

  it('finds them in the order asked for, and leaves out what is missing', async () => {
    const source = setup();
    const {
      items: [first, second],
    } = await source.list();

    const found = await source.find([
      second.id,
      'shipping-provider:nothing',
      first.id,
    ]);

    expect(found).toEqual([second, first]);
  });

  it('makes one that can be found afterwards', async () => {
    const source = setup();

    const made = await source.create({
      status: 'sent',
      trackingNumber: 'TR 4410 220',
      orderId: 'demo:7',
      carrier: 'Swift Parcel',
      direction: 'return',
      fromAddressId: 'demo:7',
      toAddressId: 'demo:7',
      weight: 2,
      parcels: 2,
      cost: { amount: 129.5, currency: 'EUR' },
      events: [
        {
          at: '2026-03-09T00:00:00.000Z',
          place: 'Eastmere',
          text: 'Picked up',
        },
      ],
      sentAt: '2026-03-09T00:00:00.000Z',
      expectedAt: '2026-03-09T00:00:00.000Z',
    });

    expect(made.id).toMatch(/^shipping-provider:/);
    expect(await source.find([made.id])).toEqual([made]);
  });

  it('changes one thing and keeps the rest', async () => {
    const source = setup();
    const {
      items: [before],
    } = await source.list();

    await source.change(before.id, { trackingNumber: 'Something else' });

    expect(await source.find([before.id])).toEqual([
      { ...before, trackingNumber: 'Something else' },
    ]);
  });

  it('refuses a step that makes no sense', async () => {
    const source = setup();
    const { id } = await source.create({
      status: 'sent',
      trackingNumber: 'TR 4410 220',
      orderId: 'demo:7',
      carrier: 'Swift Parcel',
      direction: 'return',
      fromAddressId: 'demo:7',
      toAddressId: 'demo:7',
      weight: 2,
      parcels: 2,
      cost: { amount: 129.5, currency: 'EUR' },
      events: [
        {
          at: '2026-03-09T00:00:00.000Z',
          place: 'Eastmere',
          text: 'Picked up',
        },
      ],
      sentAt: '2026-03-09T00:00:00.000Z',
      expectedAt: '2026-03-09T00:00:00.000Z',
    });

    await expect(
      source.change(id, { status: 'preparing' }),
    ).rejects.toMatchObject({ status: 409 });
  });

  it('says what it can’t do, and refuses it', async () => {
    const source = setup();

    expect(source.cannot).toEqual(['remove']);
    await expect(source.remove('shipping-provider:1')).rejects.toMatchObject({
      status: 405,
    });
  });
});

function setup() {
  const harbour = mergeConfiguration({
    market: 'harbour',
    catalog: {
      bicycle: {
        label: 'Bicycle',
        attributes: [
          { name: 'gears', label: 'Gears', type: 'number', required: true },
        ],
      },
    },
  });
  return createShippingProviderShipmentSource(
    harbour,
    createShippingProviderConnection({ now: fixedClock().now }),
  );
}
