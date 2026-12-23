import { Address } from '@marketplace/entities/address/model';
import { Order } from '@marketplace/entities/order/model';
import { Payment } from '@marketplace/entities/payment/model';
import { User } from '@marketplace/entities/user/model';
import { ThingsOfAccounts } from './connections';
import { layOut } from './lay-out';

const USERS = ['ada', 'ben', 'cleo', 'dora'].map(
  (id) => ({ id, name: id.toUpperCase(), status: 'active' }) as User,
);
const BY_ID = new Map(USERS.map((user) => [user.id, user]));

const card = (payerId: string, digits: string) =>
  ({
    payerId,
    method: 'card',
    methodText: `Card ending in ${digits}`,
  }) as Payment;

const THINGS = new ThingsOfAccounts({
  users: USERS,
  payments: [card('ada', '4207'), card('ben', '4207'), card('dora', '1111')],
  addresses: [
    { id: 'a1', street: '4 Mill Lane', postalCode: 'N1', city: 'London' },
    { id: 'a2', street: '4, mill lane', postalCode: 'n1', city: 'London' },
  ] as Address[],
  orders: [
    { buyerId: 'ben', addressId: 'a1' },
    { buyerId: 'cleo', addressId: 'a2' },
  ] as Order[],
});

describe(ThingsOfAccounts, () => {
  it('knows an address again when it is written differently', () => {
    expect(THINGS.othersWith('ben', 'a1')).toBe(1);
    expect(THINGS.othersWith('dora', 'a1')).toBe(2);
  });

  it('finds everybody who has something in common, over others too', () => {
    const { accounts, things } = THINGS.around('ada', BY_ID);

    expect(accounts.map(({ name }) => name)).toEqual(['ADA', 'BEN', 'CLEO']);
    expect(things.map(({ kind }) => kind)).toEqual(['means', 'address']);
  });

  it('shows nothing about somebody who shares nothing', () => {
    expect(THINGS.around('dora', BY_ID)).toEqual({
      accounts: [{ id: 'dora', name: 'DORA', isBlocked: false }],
      things: [],
      links: [],
    });
  });
});

describe(layOut, () => {
  it('puts everything as far out as it is steps away', () => {
    const { nodes, links } = layOut(THINGS.around('ada', BY_ID));
    const ada = nodes.get('ada') ?? { x: 0, y: 0 };
    const distances = [...nodes.values()].map(({ x, y }) =>
      Math.round(Math.hypot(x - ada.x, y - ada.y) / 170),
    );

    expect([...nodes.keys()].map((id) => id.split(' ')[0])).toEqual([
      'ada',
      'means',
      'ben',
      'address',
      'cleo',
    ]);
    expect(distances).toEqual([0, 1, 2, 3, 4]);
    expect(links).toHaveLength(4);
  });

  it('is only as large as what is in it', () => {
    const { nodes, width, height } = layOut(THINGS.around('ada', BY_ID));
    const xs = [...nodes.values()].map(({ x }) => x);
    const ys = [...nodes.values()].map(({ y }) => y);

    expect([Math.min(...xs), Math.max(...xs)]).toEqual([90, width - 90]);
    expect([Math.min(...ys), Math.max(...ys)]).toEqual([90, height - 90]);
  });
});
