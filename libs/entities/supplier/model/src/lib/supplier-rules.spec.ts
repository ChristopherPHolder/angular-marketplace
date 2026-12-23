import type { Supplier } from './supplier';
import {
  canOrderFrom,
  canSupplierBecome,
  isSupplierOpen,
  nextSupplierStatuses,
  supplierProblem,
  supplierScore,
} from './supplier-rules';

const supplier: Supplier = {
  id: 'demo:1',
  status: 'proposed',
  name: 'Alderway Wholesale',
  number: 'L-701',
  contactName: 'Ada Field',
  email: 'ada@mail.invalid',
  street: '12 Harbour Street',
  city: 'Eastmere',
  country: 'AT',
  goods: ['Lamps'],
  minimumOrder: { amount: 50, currency: 'EUR' },
  deliveryDays: 2,
  paymentDays: 7,
  onTime: 70,
  faulty: 0,
  since: '2026-03-09T12:00:00Z',
};
const create = (changes: Partial<Supplier> = {}): Supplier => ({
  ...supplier,
  ...changes,
});

describe('the rules of a supplier', () => {
  it('goes from proposed only where it may', () => {
    const one = create({ status: 'proposed' });

    expect(nextSupplierStatuses(one)).toEqual(['approved', 'blocked']);
    expect(canSupplierBecome(one, 'approved')).toBe(true);
    expect(canSupplierBecome(one, 'paused')).toBe(false);
  });

  it('knows when there is nothing left to do', () => {
    expect(isSupplierOpen(create({ status: 'proposed' }))).toBe(true);
    expect(isSupplierOpen(create({ status: 'approved' }))).toBe(false);
  });

  it('counts faulty goods more than late ones', () => {
    expect(supplierScore({ onTime: 95, faulty: 0 })).toBe(95);
    expect(supplierScore({ onTime: 95, faulty: 5 })).toBe(75);
  });

  it('only takes orders once approved, and not too small ones', () => {
    const supplier = create({
      status: 'approved',
      minimumOrder: { amount: 100, currency: 'EUR' },
    });

    expect(canOrderFrom(supplier, { amount: 100, currency: 'EUR' })).toBe(true);
    expect(canOrderFrom(supplier, { amount: 99, currency: 'EUR' })).toBe(false);
    expect(
      canOrderFrom(
        { ...supplier, status: 'paused' },
        { amount: 100, currency: 'EUR' },
      ),
    ).toBe(false);
  });

  it('is approved for something', () => {
    expect(supplierProblem(create({ status: 'approved', goods: [] }))).toBe(
      'Say what they sell first',
    );
    expect(supplierProblem(create({ status: 'approved' }))).toBeUndefined();
  });
});
