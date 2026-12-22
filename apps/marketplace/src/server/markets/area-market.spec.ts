// @vitest-environment node
import { MarketConfiguration } from '@marketplace/core/configuration/util';
import { AreaMarket } from '@marketplace/server/plugins';
import { visitorOf, SessionStore } from '@marketplace/server/session';
import { createAccounts, people } from '@marketplace/server/testing';
import { EntityChange } from '@marketplace/server/entities';
import {
  History,
  MarketData,
  OpenMarket,
} from '@marketplace/server/open-market';
import { MemorySource } from '../testing/memory-source';
import { createAreaMarket } from './area-market';

const BEN = visitorOf(new SessionStore().open(people.ben, 'sneakers'));

describe(createAreaMarket, () => {
  it('writes like a page: in the history and heard by whoever it concerns', async () => {
    const { area, history, heard } = setUp();

    const order = await area.data.create('order', { note: 'Ring' }, BEN);
    await area.data.change('order', order.id, { note: 'Knock' }, BEN);

    expect(await area.data.findOne('order', order.id)).toMatchObject({
      note: 'Knock',
    });
    expect(history.entries).toMatchObject([
      {
        kind: 'changed',
        personName: 'Ben',
        changes: [{ field: 'note', from: 'Ring', to: 'Knock' }],
      },
      { kind: 'created', personName: 'Ben' },
    ]);
    expect(heard).toMatchObject([
      { item: { note: 'Ring' }, visitor: { user: { name: 'Ben' } } },
      { item: { note: 'Knock' }, before: { note: 'Ring' } },
    ]);
  });

  it('fails when there is nothing to change', async () => {
    const { area, heard } = setUp();

    await expect(
      area.data.change('order', 'demo:gone', {}, BEN),
    ).rejects.toMatchObject({ statusCode: 404 });
    expect(heard).toEqual([]);
  });
});

describe('its people', () => {
  it('are found without what their provider gave us to keep', async () => {
    const { area } = setUp();

    expect(await area.people.find('demo:ada')).toEqual({
      id: 'demo:ada',
      name: 'Ada',
      permissions: [],
    });
    expect(await area.people.find('demo:ben')).toMatchObject({
      sellerId: 'demo:kicks',
      permissions: expect.arrayContaining(['selling.sales.view']),
    });
    expect(await area.people.find('demo:gone')).toBeUndefined();
  });

  it('hear what an area has to say', async () => {
    const { area, told } = setUp();

    await area.people.tell('demo:ada', { topic: 'test', text: 'Hello' });

    expect(told).toEqual([['demo:ada', 'Hello']]);
  });
});

function setUp() {
  const told: [string, string][] = [];
  const orders = new MemorySource('demo', []);
  const history = new History();
  const heard: EntityChange[] = [];
  const market = {
    configuration: { language: 'en' } as MarketConfiguration,
    data: new MarketData(
      [
        { source: 'demo', kind: 'order', create: () => orders },
        { source: 'demo', kind: 'authentication', create: createAccounts },
      ],
      { order: [{ use: 'demo' }], authentication: [{ use: 'demo' }] },
      () => undefined,
    ),
    history,
  } as unknown as OpenMarket;
  const area: AreaMarket = createAreaMarket(
    market,
    (one) => heard.push(one),
    async (personId, { text }) => void told.push([personId, text]),
  );
  return { area, history, heard, told };
}
