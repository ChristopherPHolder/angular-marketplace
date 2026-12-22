// @vitest-environment node
import { MarketConfiguration } from '@marketplace/core/configuration/util';
import { AreaMarket } from '@marketplace/server/plugins';
import { visitorOf, SessionStore } from '@marketplace/server/session';
import { people } from '@marketplace/server/testing';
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

function setUp() {
  const orders = new MemorySource('demo', []);
  const history = new History();
  const heard: EntityChange[] = [];
  const market = {
    configuration: { language: 'en' } as MarketConfiguration,
    data: new MarketData(
      [{ source: 'demo', kind: 'order', create: () => orders }],
      { order: [{ use: 'demo' }] },
      () => undefined,
    ),
    history,
  } as unknown as OpenMarket;
  const area: AreaMarket = createAreaMarket(market, (one) => heard.push(one));
  return { area, history, heard };
}
