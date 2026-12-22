// @vitest-environment node
import { Item } from './entity-access';
import { EntityChange } from './entity-routes';
import { followUp } from './follow-up';
import { MarketData } from './market-data';

const ORDER: Item = {
  id: 'demo:1',
  number: 'A-77',
  sellerId: 'demo:kicks',
  addressId: 'demo:home',
  deliveryMode: 'parcel',
};

describe(followUp, () => {
  it.each([
    ['paid', 'refunded'],
    ['pending', 'cancelled'],
  ])('turns a %s payment into a %s one', async (status, next) => {
    const things = { payment: [{ id: 'demo:9', orderId: 'demo:1', status }] };

    const changes = await after('order', 'paid', 'cancelled', things);

    expect(changes.map(({ item }) => item['status'])).toEqual([next]);
  });

  it('pays nothing back twice', async () => {
    const things = {
      payment: [{ id: 'demo:9', orderId: 'demo:1', status: 'refunded' }],
    };

    expect(await after('order', 'delivered', 'returned', things)).toEqual([]);
  });

  it('has a label ready once the seller packs, and only one', async () => {
    const things: Record<string, Item[]> = {
      shipment: [],
      seller: [{ id: 'demo:kicks', addressId: 'demo:shop' }],
    };

    const [made] = await after('order', 'paid', 'preparing', things);

    expect(made).toMatchObject({
      kind: 'shipment',
      item: { fromAddressId: 'demo:shop', toAddressId: 'demo:home' },
    });
    expect(await after('order', 'paid', 'preparing', things)).toEqual([]);
  });

  it('moves the order on with its parcel', async () => {
    const things = { order: [{ ...ORDER, status: 'preparing' }] };

    const [moved] = await after('shipment', 'preparing', 'sent', things);

    expect(moved).toMatchObject({ kind: 'order', item: { status: 'shipped' } });
  });

  async function after(
    kind: string,
    before: string,
    status: string,
    things: Record<string, Item[]>,
  ) {
    const about =
      kind === 'order' ? ORDER : { id: 'demo:5', orderId: 'demo:1' };
    const data = {
      all: async (one: string) => things[one] ?? [],
      findOne: async (one: string) => things[one]?.[0],
      create: async (one: string, draft: object) => {
        const made = { ...draft, id: 'demo:new' };
        things[one].push(made);
        return made;
      },
      change: async (one: string, id: string, changes: object) => ({
        ...things[one].find((item) => item.id === id),
        ...changes,
      }),
    } as unknown as MarketData;
    return followUp({
      market: { data },
      kind,
      item: { ...about, status },
      before: { ...about, status: before },
      visitor: {},
    } as unknown as EntityChange);
  }
});
