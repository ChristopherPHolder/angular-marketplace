// @vitest-environment node
import { createMarketServer } from '@marketplace/server/testing';
import { requestRoutes } from './request-routes';
import { RequestStore } from './request-store';

const createTestServer = () =>
  createMarketServer((app) =>
    app.register(requestRoutes, {
      prefix: '/requests',
      store: new RequestStore(),
    }),
  );

const REQUESTS = '/api/markets/sneakers/requests';
const testDrive = {
  kind: 'purchase/reservations/time-slots',
  about: 'demo:12',
  answers: { day: '2027-01-14', phone: '030 1234', extras: ['Seat', 'Child'] },
};

describe('requestRoutes', () => {
  it('keeps what somebody asked for, and shows it to them', async () => {
    const ada = await (await createTestServer()).signedIn('ada');

    const sent = await ada.post(REQUESTS, testDrive);

    expect(sent.statusCode).toBe(201);
    expect(sent.json()).toMatchObject({ ...testDrive, status: 'sent' });
    expect((await ada.get(REQUESTS)).json()).toMatchObject({
      total: 1,
      items: [testDrive],
    });
  });

  it("shows nobody else's requests, and none from another market", async () => {
    const server = await createTestServer();
    const [ada, ben] = [
      await server.signedIn('ada'),
      await server.signedIn('ben'),
    ];
    await ada.post(REQUESTS, testDrive);

    expect((await ben.get(REQUESTS)).json()).toMatchObject({ total: 0 });
    expect((await ada.get('/api/markets/homes/requests')).json()).toMatchObject(
      { total: 0 },
    );
  });

  it('ignores who somebody says they are', async () => {
    const server = await createTestServer();
    const ben = await server.signedIn('ben');

    await ben.post(REQUESTS, { ...testDrive, personId: 'demo:ada' });

    const ada = await server.signedIn('ada');
    expect((await ada.get(REQUESTS)).json()).toMatchObject({ total: 0 });
  });

  it('takes requests from visitors, who have to sign in to read any', async () => {
    const visitor = (await createTestServer()).visitor();

    expect((await visitor.post(REQUESTS, testDrive)).statusCode).toBe(201);
    expect((await visitor.get(REQUESTS)).statusCode).toBe(401);
  });

  it('shows only the kind asked for', async () => {
    const ada = await (await createTestServer()).signedIn('ada');
    await ada.post(REQUESTS, testDrive);
    await ada.post(REQUESTS, {
      ...testDrive,
      kind: 'purchase/reservations/stay-calendar',
    });

    const found = await ada.get(
      `${REQUESTS}?kind=purchase/reservations/stay-calendar`,
    );

    expect(found.json()).toMatchObject({
      total: 1,
      items: [{ kind: 'purchase/reservations/stay-calendar' }],
    });
  });

  it.each([
    ['product/spaceships/time-slots', 422],
    ['purchase/reservations', 400],
    ['purchase/reservations/time-slots/more', 400],
    ['purchase/reservations/../secrets', 400],
  ])('refuses %s, which is no form of ours', async (kind, status) => {
    const ada = await (await createTestServer()).signedIn('ada');

    const answer = await ada.post(REQUESTS, { ...testDrive, kind });

    expect(answer.statusCode).toBe(status);
  });

  it('refuses a body that is too large or too deep', async () => {
    const ada = await (await createTestServer()).signedIn('ada');
    const long = { ...testDrive, answers: { message: 'a'.repeat(40_000) } };
    const deep = {
      ...testDrive,
      answers: JSON.parse(`${'{"a":'.repeat(50)}1${'}'.repeat(50)}`),
    };

    expect((await ada.post(REQUESTS, long)).statusCode).toBe(413);
    expect((await ada.post(REQUESTS, deep)).statusCode).toBe(400);
  });

  it('stops somebody who keeps sending', async () => {
    const server = await createTestServer();
    const ada = await server.signedIn('ada');
    for (let sent = 0; sent < 30; sent++) await ada.post(REQUESTS, testDrive);

    expect((await ada.post(REQUESTS, testDrive)).statusCode).toBe(429);
    const ben = await server.signedIn('ben');
    expect((await ben.post(REQUESTS, testDrive)).statusCode).toBe(201);
  });
});
