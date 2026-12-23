import { Payment } from '@marketplace/entities/payment/model';
import { User } from '@marketplace/entities/user/model';
import { ThingsOfAccounts } from './connections';
import { factsOfPayments } from './payment-facts';

describe(factsOfPayments, () => {
  it('compares a payment with those before it', () => {
    const facts = factsFor([
      pay('1', '2026-03-01T10:00:00Z', 20),
      pay('2', '2026-03-02T10:00:00Z', 30, 'failed'),
      pay('3', '2026-03-09T09:00:00Z', 25),
      pay('4', '2026-03-09T10:00:00Z', 250),
    ]);

    expect(facts.get('1')).toMatchObject({ timesUsual: 1, paymentsToday: 1 });
    expect(facts.get('4')).toMatchObject({
      amount: 250,
      timesUsual: 10,
      paymentsToday: 2,
      failedBefore: 1,
    });
  });

  it('knows how old the account was back then', () => {
    const facts = factsFor(
      [pay('1', '2026-03-05T10:00:00Z', 20)],
      [{ id: 'ada', joinedAt: '2026-03-01T10:00:00Z', verified: true }],
    );

    expect(facts.get('1')).toMatchObject({ accountAge: 4, verified: 'yes' });
  });

  it('counts others with the same card, but not with a wallet', () => {
    const facts = factsFor([
      pay('1', '2026-03-01T10:00:00Z', 20),
      { ...pay('2', '2026-03-02T10:00:00Z', 20), payerId: 'ben' },
      wallet('3', 'ada'),
      wallet('4', 'ben'),
    ]);

    expect(facts.get('1')).toMatchObject({ sharedMeans: 1 });
    expect(facts.get('3')).toMatchObject({ sharedMeans: 0 });
  });

  const factsFor = (
    payments: readonly Payment[],
    users: readonly Partial<User>[] = [],
  ) =>
    factsOfPayments(
      payments,
      new Map(users.map((user) => [user.id ?? '', user as User])),
      new Map(),
      new ThingsOfAccounts({ users: [], payments, orders: [], addresses: [] }),
    );

  const pay = (
    id: string,
    createdAt: string,
    amount: number,
    status: Payment['status'] = 'paid',
  ) =>
    ({
      id,
      createdAt,
      status,
      payerId: 'ada',
      amount: { amount, currency: 'EUR' },
      method: 'card',
      methodText: 'Card ending in 4207',
      risk: 5,
    }) as Payment;

  const wallet = (id: string, payerId: string): Payment => ({
    ...pay(id, '2026-03-03T10:00:00Z', 20),
    payerId,
    method: 'wallet',
    methodText: 'Wallet',
  });
});
