// @vitest-environment node
import { createTestServer } from '../testing/create-test-server';

const DRAFT = '/api/markets/sneakers/draft';
const VERSIONS = '/api/markets/sneakers/versions';
const CONFIGURATION = '/api/markets/sneakers/configuration';

describe('versionRoutes', () => {
  it('keeps a change to itself until somebody publishes it', async () => {
    const { elif, visitor } = await openStudio();

    const saved = await elif.post(DRAFT, {
      revision: 1,
      changes: { theme: { 'color-primary': '#7a1f5c' } },
    });

    expect(saved.json()).toMatchObject({
      revision: 2,
      by: 'Elif',
      changes: { theme: { 'color-primary': '#7a1f5c' } },
      problems: [],
    });
    expect((await visitor.get(CONFIGURATION)).json().theme).toEqual({});

    const published = await elif.post(VERSIONS, {
      revision: 2,
      note: 'Plum for spring',
    });

    expect(published.statusCode).toBe(201);
    expect((await visitor.get(CONFIGURATION)).json().theme).toEqual({
      'color-primary': '#7a1f5c',
    });
    expect((await elif.get(DRAFT)).json().changes).toEqual({});
    expect((await elif.get(VERSIONS)).json()).toMatchObject([
      { number: 2, by: 'Elif', note: 'Plum for spring', sections: ['theme'] },
      { number: 1, sections: [] },
    ]);
  });

  it('gives people the words of a market in their language', async () => {
    const { elif, visitor } = await openStudio();
    await elif.post(DRAFT, {
      revision: 1,
      changes: {
        translations: { de: { 'Fresh kicks': 'Frisch eingetroffen' } },
      },
    });
    await elif.post(VERSIONS, { revision: 2 });

    const german = await visitor.get('/api/markets/sneakers/texts/de');
    const spanish = await visitor.get('/api/markets/sneakers/texts/es');

    expect(german.json().texts['Fresh kicks']).toBe('Frisch eingetroffen');
    expect(spanish.json().texts).not.toHaveProperty('Fresh kicks');
    expect((await visitor.get(CONFIGURATION)).json()).not.toHaveProperty(
      'translations',
    );
  });

  it('leaves the other markets alone', async () => {
    const { elif, visitor } = await openStudio();
    await elif.post(DRAFT, { revision: 1, changes: { name: 'Laces' } });
    await elif.post(VERSIONS, { revision: 2 });

    const homes = await visitor.get('/api/markets/homes/configuration');
    const list = (await visitor.get('/api/markets')).json();

    expect(homes.json().name).toBe('homes');
    expect(list.map(({ name }: { name: string }) => name)).toEqual([
      'Laces',
      'homes',
    ]);
  });

  it('goes back to an earlier version by way of a draft', async () => {
    const { elif, visitor } = await openStudio();
    await elif.post(DRAFT, { revision: 1, changes: { name: 'Laces' } });
    await elif.post(VERSIONS, { revision: 2 });

    const restored = await elif.post(`${VERSIONS}/1/restore`, { revision: 3 });

    expect(restored.json().changes).toEqual({ name: 'sneakers' });
    expect((await visitor.get(CONFIGURATION)).json().name).toBe('Laces');
    expect(
      (await elif.post(`${VERSIONS}/9/restore`, { revision: 4 })).statusCode,
    ).toBe(404);
  });

  it('keeps what a kind of listing brings to its page', async () => {
    const { elif } = await openStudio();
    const seats = {
      widget: 'product/seating/seat-map',
      options: { field: 'seat' },
    };
    const boat = {
      label: 'Boat',
      attributes: [
        {
          name: 'services',
          label: 'Services',
          type: 'table',
          settings: { columns: [{ name: 'day', label: 'Day', type: 'date' }] },
        },
      ],
      slots: { main: [{ arrange: 'stack', widgets: [seats] }] },
    };

    const saved = await elif.post(DRAFT, {
      revision: 1,
      changes: { catalog: { boat } },
    });

    expect(saved.json().changes).toEqual({ catalog: { boat } });
  });

  it('forgets a change that is taken back, or was none', async () => {
    const { elif } = await openStudio();
    const { published } = (await elif.get(DRAFT)).json();
    await elif.post(DRAFT, { revision: 1, changes: { name: 'Laces' } });

    const back = await elif.post(DRAFT, {
      revision: 2,
      changes: { name: null, modules: [...published.modules].reverse() },
    });

    expect(back.json().changes).toEqual({});
    expect((await elif.post(VERSIONS, { revision: 3 })).statusCode).toBe(409);
  });

  it("doesn't let two people undo each other's work", async () => {
    const { elif } = await openStudio();
    await elif.post(DRAFT, { revision: 1, changes: { name: 'Laces' } });

    const late = await elif.post(DRAFT, {
      revision: 1,
      changes: { name: 'Soles' },
    });

    expect(late.statusCode).toBe(409);
    expect((await elif.get(DRAFT)).json().changes).toEqual({ name: 'Laces' });
  });

  it("won't publish what people can't read", async () => {
    const { elif } = await openStudio();
    const changes = {
      theme: { 'color-text': '#cccccc', 'color-background': '#ffffff' },
    };

    const saved = await elif.post(DRAFT, { revision: 1, changes });

    expect(saved.json().problems[0]).toEqual({
      section: 'theme',
      text: 'Text on the background is hard to read: 1.6, and it takes 4.5',
    });
    expect((await elif.post(VERSIONS, { revision: 2 })).statusCode).toBe(422);
  });

  it('takes the permission of the page a change is made on', async () => {
    const { elif, server } = await openStudio();
    // Finn only looks after texts.
    const finn = await server.signedIn('finn');

    const text = await finn.post(DRAFT, {
      revision: 1,
      changes: { texts: { Bag: 'Cart' } },
    });
    const look = await finn.post(DRAFT, {
      revision: 2,
      changes: { theme: {} },
    });

    expect([text.statusCode, look.statusCode]).toEqual([200, 403]);
    expect((await finn.post(VERSIONS, { revision: 2 })).statusCode).toBe(403);
    expect((await elif.post(VERSIONS, { revision: 2 })).statusCode).toBe(201);
  });

  it('shows the draft to nobody outside the studio', async () => {
    const { server, visitor } = await openStudio();
    const ada = await server.signedIn('ada');

    for (const url of [DRAFT, VERSIONS]) {
      expect((await visitor.get(url)).statusCode).toBe(401);
      expect((await ada.get(url)).statusCode).toBe(403);
    }
  });

  it('ignores settings there are none of, and the address of the market', async () => {
    const { elif } = await openStudio();
    const changes = { script: 'alert(1)', market: 'homes', name: 'Laces' };

    const saved = await elif.post(DRAFT, { revision: 1, changes });

    expect(saved.json().changes).toEqual({ name: 'Laces' });
  });

  it.each([
    [
      'another website in the menu',
      { navigation: [{ label: 'Win', path: '//evil.example' }] },
    ],
    [
      'a page without slots',
      { pages: { 'search/results/results': { template: 'table' } } },
    ],
    ['a currency nobody has', { currency: '€' }],
  ])('refuses %s', async (_what, changes) => {
    const { elif } = await openStudio();

    const answer = await elif.post(DRAFT, { revision: 1, changes });

    expect(answer.statusCode).toBe(400);
  });
});

async function openStudio() {
  const server = await createTestServer();
  return {
    server,
    visitor: server.visitor(),
    elif: await server.signedIn('elif'),
  };
}
