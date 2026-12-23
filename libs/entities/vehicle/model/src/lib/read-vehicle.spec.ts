import { readVehicle } from './read-vehicle';
import { vehicleWords, selectVehicles } from './select-vehicles';
import type { Vehicle } from './vehicle';

const vehicle: Vehicle = {
  id: 'demo:1',
  status: 'ready',
  name: 'Van 1',
  plate: 'XA 1024',
  kind: 'van',
  payload: 80,
  kilometres: 500,
  inspectionDueAt: '2026-03-09T12:00:00Z',
  electric: false,
};

describe(readVehicle, () => {
  it('reads what we send, and nothing else', () => {
    expect(readVehicle({ ...vehicle, surprise: true })).toEqual(vehicle);
  });

  it('refuses it without name', () => {
    expect(readVehicle({ ...vehicle, name: undefined })).toBeUndefined();
    expect(readVehicle({ ...vehicle, status: 'made-up' })).toBeUndefined();
    expect(readVehicle('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readVehicle({ ...vehicle, note: Symbol() })).toEqual(vehicle);
  });
});

describe(selectVehicles, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...vehicle, id: `demo:${id}` }));
    const all = [vehicle, ...others];

    expect(vehicleWords(vehicle)).toContain('Van 1');
    expect(
      selectVehicles(all, { text: 'van', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectVehicles(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectVehicles(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
