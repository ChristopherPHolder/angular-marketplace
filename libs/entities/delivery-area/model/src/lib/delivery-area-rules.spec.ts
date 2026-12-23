import type { DeliveryArea } from './delivery-area';
import {
  canDeliveryAreaBecome,
  deliveryAreaProblem,
  deliveryFeeFor,
  isDeliveryAreaOpen,
  nextDeliveryAreaStatuses,
} from './delivery-area-rules';

const deliveryArea: DeliveryArea = {
  id: 'demo:1',
  status: 'active',
  name: 'Old town',
  postalCodes: ['10200'],
  fee: { amount: 3, currency: 'EUR' },
  leadDays: 1,
  weekdays: ['Monday'],
  sameDay: false,
};
const create = (changes: Partial<DeliveryArea> = {}): DeliveryArea => ({
  ...deliveryArea,
  ...changes,
});

describe('the rules of a delivery area', () => {
  it('goes from active only where it may', () => {
    const one = create({ status: 'active' });

    expect(nextDeliveryAreaStatuses(one)).toEqual(['paused']);
    expect(canDeliveryAreaBecome(one, 'paused')).toBe(true);
  });

  it('knows when there is nothing left to do', () => {
    expect(isDeliveryAreaOpen(create({ status: 'paused' }))).toBe(true);
    expect(isDeliveryAreaOpen(create({ status: 'active' }))).toBe(false);
  });

  it('delivers for free from a certain amount', () => {
    const area = create({
      fee: { amount: 5, currency: 'EUR' },
      freeFrom: { amount: 50, currency: 'EUR' },
    });

    expect(deliveryFeeFor(area, 49)).toBe(5);
    expect(deliveryFeeFor(area, 50)).toBe(0);
  });

  it('serves somewhere', () => {
    expect(deliveryAreaProblem(create({ postalCodes: [] }))).toBe(
      'Name at least one postal code',
    );
  });
});
