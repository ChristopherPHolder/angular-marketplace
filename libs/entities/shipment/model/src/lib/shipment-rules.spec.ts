import { lastShipmentEvent, shipmentProgress } from './shipment-rules';

describe('the rules of a delivery', () => {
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
