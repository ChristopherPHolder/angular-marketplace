// @vitest-environment node
import { Layer } from 'effect';
import { onTestFinished } from 'vitest';
import {
  DEMO_PASSWORD,
  DEMO_PEOPLE,
} from '@marketplace/sources/demo/authentication';
import { markets } from '@marketplace/server/markets';
import { Storage } from '@marketplace/toolkit/storage';
import { KeptData } from '@marketplace/server/storage';
import { sqliteStorage } from '@marketplace/server/storage-file';
import { Client } from '@marketplace/server/http/testing';
import { plannedSources } from './markets/planned-sources';
import { startServer } from './testing/start-server';

describe('a restart, with storage', () => {
  it('keeps who is signed in and the markets they opened', async () => {
    const storage = sqliteStorage(':memory:');
    onTestFinished(() => storage.close());
    const [, , staff] = DEMO_PEOPLE;

    const first = await start(storage);
    const client = new Client(first, { 'x-market': 'solestead' });
    await client.signIn(staff.email, DEMO_PASSWORD);
    const opened = await client.post('/api/markets', {
      market: 'boats',
      name: 'Boats',
      description: 'Boats and what belongs to them.',
      language: 'en',
      currency: 'CHF',
      preset: 'magazine',
      like: 'solestead',
    });
    expect(opened.statusCode).toBe(201);
    await first.close();

    const again = await start(storage);
    const same = new Client(again, { 'x-market': 'solestead' });
    Object.assign(same.cookies, client.cookies);

    expect((await same.get('/api/session')).json()).toMatchObject({
      name: staff.name,
    });
    expect(
      (await same.get('/api/markets/boats/configuration')).json(),
    ).toMatchObject({ currency: 'CHF' });
  });

  it('keeps what a seller set up', async () => {
    const storage = sqliteStorage(':memory:');
    onTestFinished(() => storage.close());
    const [, seller] = DEMO_PEOPLE;
    const profiles = '/api/markets/solestead/areas/selling/shipping-profiles';
    const table = '/api/markets/solestead/settings/selling/sales/sales';
    const mine = [
      {
        id: 'small',
        name: 'Small parcels',
        readyInDays: 1,
        regions: [{ region: 'home', shipping: 3, fromDays: 1, toDays: 2 }],
      },
    ];

    const first = await start(storage);
    const client = new Client(first, { 'x-market': 'solestead' });
    await client.signIn(seller.email, DEMO_PASSWORD);
    expect((await client.put(profiles, mine)).statusCode).toBe(200);
    expect((await client.put(table, { columns: ['number'] })).statusCode).toBe(
      200,
    );
    await first.close();

    const again = new Client(await start(storage), {
      'x-market': 'solestead',
    });
    Object.assign(again.cookies, client.cookies);

    expect((await again.get(profiles)).json()).toEqual(mine);
    expect((await again.get(table)).json()).toEqual({ columns: ['number'] });
  });
});

/** The storage stays open, for the next one. */
const start = (storage: Storage) =>
  startServer(
    { markets, sourcesFor: plannedSources({ storage }) },
    Layer.succeed(KeptData, storage),
  );
