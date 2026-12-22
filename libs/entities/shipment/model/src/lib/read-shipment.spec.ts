import { readShipment } from './read-shipment';
import { shipmentWords, selectShipments } from './select-shipments';
import type { Shipment } from './shipment';

const shipment: Shipment = {
  id: 'demo:1',
  status: 'preparing',
  trackingNumber: 'TR 4410 220',
  orderId: 'demo:1',
  orderName: 'Somebody',
  carrier: 'Swift Parcel',
  direction: 'outbound',
  fromAddressId: 'demo:1',
  fromAddressName: 'Somebody',
  toAddressId: 'demo:1',
  toAddressName: 'Somebody',
  weight: 1,
  parcels: 1,
  events: [
    { at: '2026-03-09T12:00:00Z', place: 'Eastmere', text: 'Picked up' },
  ],
};

describe(readShipment, () => {
  it('reads what we send, and nothing else', () => {
    expect(readShipment({ ...shipment, surprise: true })).toEqual(shipment);
  });

  it('refuses it without trackingNumber', () => {
    expect(
      readShipment({ ...shipment, trackingNumber: undefined }),
    ).toBeUndefined();
    expect(readShipment({ ...shipment, status: 'made-up' })).toBeUndefined();
    expect(readShipment('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readShipment({ ...shipment, cost: Symbol() })).toEqual(shipment);
  });
});

describe(selectShipments, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...shipment, id: `demo:${id}` }));
    const all = [shipment, ...others];

    expect(shipmentWords(shipment)).toContain('TR 4410 220');
    expect(
      selectShipments(all, { text: 'tr', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectShipments(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectShipments(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
