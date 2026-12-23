import type { Carrier } from './carrier';
import {
  canCarrierBecome,
  carrierProblem,
  isCarrierOpen,
  nextCarrierStatuses,
} from './carrier-rules';

const carrier: Carrier = {
  id: 'demo:1',
  status: 'setup',
  name: 'Harbour Parcel',
  code: 'HBP',
  services: ['Standard'],
  countries: ['AT'],
  maxWeight: 10,
  onTime: 80,
  tracking: false,
};
const create = (changes: Partial<Carrier> = {}): Carrier => ({
  ...carrier,
  ...changes,
});

describe('the rules of a carrier', () => {
  it('goes from setup only where it may', () => {
    const one = create({ status: 'setup' });

    expect(nextCarrierStatuses(one)).toEqual(['active', 'ended']);
    expect(canCarrierBecome(one, 'active')).toBe(true);
    expect(canCarrierBecome(one, 'paused')).toBe(false);
  });

  it('knows when there is nothing left to do', () => {
    expect(isCarrierOpen(create({ status: 'setup' }))).toBe(true);
    expect(isCarrierOpen(create({ status: 'ended' }))).toBe(false);
  });

  it('says what is wrong', () => {
    expect(carrierProblem(create({ status: 'active', services: [] }))).toBe(
      'Add a service first',
    );
    expect(carrierProblem(create({ status: 'active' }))).toBeUndefined();
  });
});
