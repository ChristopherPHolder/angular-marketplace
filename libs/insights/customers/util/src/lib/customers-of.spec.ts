import { Order } from '@marketplace/entities/order/model';
import { orderMother } from '@marketplace/entities/order/testing';
import { customersOf, inGroup, inOrder, sumsOf } from './customers-of';

const NOW = new Date('2026-12-20T12:00:00Z');

const order = (
  buyerId: string,
  amount: number,
  placedAt: string,
  status: Order['status'] = 'delivered',
) =>
  orderMother.build({
    id: `demo:${buyerId}-${placedAt}`,
    buyerId,
    buyerName: buyerId.toUpperCase(),
    status,
    subtotal: { amount, currency: 'EUR' },
    placedAt: `${placedAt}T10:00:00Z`,
  });

describe(customersOf, () => {
  const customers = customersOf([
    order('ada', 40, '2026-06-01'),
    order('ben', 100, '2026-05-01'),
    order('ada', 30, '2026-12-01', 'returned'),
    order('cleo', 900, '2026-12-02', 'cancelled'),
    order('dora', 20, '2026-12-03', 'placed'),
  ]);

  it('puts together what each of them bought, without what nobody paid', () => {
    expect(customers).toEqual([
      expect.objectContaining({
        id: 'ada',
        name: 'ADA',
        orders: 2,
        spent: 70,
        firstAt: '2026-06-01T10:00:00Z',
        lastAt: '2026-12-01T10:00:00Z',
        lastOrderId: 'demo:ada-2026-12-01',
      }),
      expect.objectContaining({ id: 'ben', orders: 1, spent: 100 }),
    ]);
  });

  it('says how much comes from those who came back', () => {
    expect(sumsOf(customers)).toEqual({
      customers: 2,
      cameBack: 1,
      spent: 170,
      spentByThem: 70,
    });
  });

  it('knows who came back, and who hasn’t been here for long', () => {
    const namesIn = (group: 'back' | 'quiet') =>
      customers.filter((one) => inGroup(one, group, NOW)).map(({ id }) => id);

    expect(namesIn('back')).toEqual(['ada']);
    expect(namesIn('quiet')).toEqual(['ben']);
  });

  it('puts whoever spent most first, or whoever came most often', () => {
    const [bySpent] = inOrder(customers, '-spent');
    const [byOrders] = inOrder(customers, '-orders');

    expect([bySpent.id, byOrders.id]).toEqual(['ben', 'ada']);
  });
});
