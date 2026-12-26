// @vitest-environment node
import { Effect, Layer } from 'effect';
import { KeptData } from '@marketplace/server/storage';
import type { SettingDocument } from '@marketplace/core/configuration/util';
import { createMarketServer } from '@marketplace/server/testing';
import { memoryStorage } from '@marketplace/toolkit/storage';
import { PersonalBook } from './personal-book';
import { personalRoutes } from './personal-routes';

const BASE = '/api/markets/sneakers/personal';

describe('personalRoutes', () => {
  it('gives visitors no groups, and nothing anybody may keep', async () => {
    const server = await createServer();

    const answer = await server.visitor().get(BASE);

    expect(answer.json()).toEqual({ market: {}, groups: [], person: {} });
    expect(answer.headers['cache-control']).toBe('no-store');
  });

  it('keeps what somebody chose, only for them', async () => {
    const server = await createServer();
    const ada = await server.signedIn('ada');
    const table = `${BASE}/own/${encodeURIComponent('table:orders')}`;

    expect((await ada.put(table, { hidden: ['date'] })).statusCode).toBe(204);

    expect((await ada.get(BASE)).json().person).toEqual({
      'table:orders': { hidden: ['date'] },
    });
    const ben = await server.signedIn('ben');
    expect((await ben.get(BASE)).json().person).toEqual({});
  });

  it('knows it again after a restart, and what somebody let go stays gone', async () => {
    const storage = memoryStorage();
    const first = new Map([['demo:ada', { saved: { listings: ['demo:1'] } }]]);
    const afterRestart = <A>(
      ask: (book: PersonalBook['Service']) => Effect.Effect<A>,
    ) =>
      PersonalBook.use(ask).pipe(
        Effect.provide(PersonalBook.layerOf(() => first)),
        Effect.provideService(KeptData, storage),
        Effect.runPromise,
      );
    const ofAda = () =>
      afterRestart((book) =>
        Effect.map(
          book.layersFor('sneakers', 'demo:ada'),
          ({ person }) => person,
        ),
      );
    const set = (subject: string, values?: SettingDocument) =>
      afterRestart((book) =>
        book.set('sneakers', 'person:demo:ada', subject, values),
      );
    expect(await ofAda()).toEqual({ saved: { listings: ['demo:1'] } });

    await set('display', { calm: true });
    expect(await ofAda()).toMatchObject({ display: { calm: true } });

    await set('display');
    await set('saved');
    expect(await ofAda()).toEqual({});
  });

  it('doesn’t let people set their own price', async () => {
    const server = await createServer();
    const ada = await server.signedIn('ada');

    const answer = await ada.put(`${BASE}/own/prices`, { percentOff: 90 });

    expect(answer.statusCode).toBe(403);
  });

  it('lets only an operator manage groups and what they get', async () => {
    const server = await createServer();
    const group = `${BASE}/operator/groups/vip`;
    const price = `${BASE}/operator/settings/group:vip/prices`;
    const ben = await server.signedIn('ben');
    expect(
      (await ben.put(group, { label: 'VIP', members: [] })).statusCode,
    ).toBe(403);

    const dora = await server.signedIn('dora');
    await dora.put(group, { label: 'VIP', members: ['demo:ada'] });
    expect((await dora.put(price, { percentOff: 10 })).statusCode).toBe(204);

    const ada = await server.signedIn('ada');
    expect((await ada.get(BASE)).json().groups).toEqual([
      { id: 'vip', label: 'VIP', values: { prices: { percentOff: 10 } } },
    ]);
  });

  const createServer = () =>
    createMarketServer(personalRoutes.pipe(Layer.provide(PersonalBook.layer)));
});
