import type { Vehicle } from './vehicle';
import {
  canVehicleBecome,
  isInspectionDue,
  isVehicleOpen,
  nextVehicleStatuses,
  vehicleProblem,
} from './vehicle-rules';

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
const create = (changes: Partial<Vehicle> = {}): Vehicle => ({
  ...vehicle,
  ...changes,
});

describe('the rules of a vehicle', () => {
  it('goes from ready only where it may', () => {
    const one = create({ status: 'ready' });

    expect(nextVehicleStatuses(one)).toEqual([
      'on-the-road',
      'workshop',
      'retired',
    ]);
    expect(canVehicleBecome(one, 'on-the-road')).toBe(true);
  });

  it('knows when there is nothing left to do', () => {
    expect(isVehicleOpen(create({ status: 'ready' }))).toBe(true);
    expect(isVehicleOpen(create({ status: 'retired' }))).toBe(false);
  });

  it('is due for inspection a month ahead', () => {
    const now = new Date('2026-03-01T00:00:00Z');

    expect(
      isInspectionDue(create({ inspectionDueAt: '2026-03-20T00:00:00Z' }), now),
    ).toBe(true);
    expect(
      isInspectionDue(create({ inspectionDueAt: '2026-06-01T00:00:00Z' }), now),
    ).toBe(false);
  });

  it('carries something', () => {
    expect(vehicleProblem(create({ payload: 0 }))).toBe(
      'Say how much it carries',
    );
  });
});
