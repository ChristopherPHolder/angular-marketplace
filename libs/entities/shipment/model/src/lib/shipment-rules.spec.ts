import type { Shipment } from './shipment';
import {
  canShipmentBecome,
  isShipmentOpen,
  lastShipmentEvent,
  nextShipmentStatuses,
  shipmentProgress,
} from './shipment-rules';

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
const create = (changes: Partial<Shipment> = {}): Shipment => ({
  ...shipment,
  ...changes,
});

describe('the rules of a delivery', () => {
  it('goes from preparing only where it may', () => {
    const one = create({ status: 'preparing' });

    expect(nextShipmentStatuses(one)).toEqual(['sent', 'cancelled']);
    expect(canShipmentBecome(one, 'sent')).toBe(true);
    expect(canShipmentBecome(one, 'delayed')).toBe(false);
  });

  it('knows when there is nothing left to do', () => {
    expect(isShipmentOpen(create({ status: 'preparing' }))).toBe(true);
    expect(isShipmentOpen(create({ status: 'delivered' }))).toBe(false);
  });

  it('gets further along the way', () => {
    expect(shipmentProgress({ status: 'preparing' })).toBe(10);
    expect(shipmentProgress({ status: 'delivered' })).toBe(100);
  });

  it('finds the newest event, whatever order they came in', () => {
    const events = [
      { at: '2026-03-09T09:00:00Z', place: 'Eastmere', text: 'Sorted' },
      { at: '2026-03-09T17:00:00Z', place: 'Northfield', text: 'Handed over' },
      { at: '2026-03-08T17:00:00Z', place: 'Eastmere', text: 'Picked up' },
    ];

    expect(lastShipmentEvent({ events })?.text).toBe('Handed over');
    expect(lastShipmentEvent({ events: [] })).toBeUndefined();
  });
});
