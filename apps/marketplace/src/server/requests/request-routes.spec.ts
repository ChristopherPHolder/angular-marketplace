// @vitest-environment node
import express from 'express';
import { answerErrors } from '../http/http-error';
import { Visitor } from '../session/visitor';
import { startServer } from '../testing/start-server';
import { visitorWith } from '../testing/visitors';
import { requestRoutes } from './request-routes';
import { RequestStore } from './request-store';

const testDrive = {
  kind: 'kits/cars/test-drive',
  about: 'demo:12',
  answers: { day: '2027-01-14', phone: '030 1234' },
};

describe('requestRoutes', () => {
  it('keeps what somebody asked for, and shows it to them', async () => {
    const { ask, read } = await setup();

    const sent = await ask('ada', testDrive);

    expect(sent.status).toBe(201);
    expect(await sent.json()).toMatchObject({ ...testDrive, status: 'sent' });
    const { items, total } = await (await read('ada')).json();
    expect(total).toBe(1);
    expect(items).toMatchObject([testDrive]);
  });

  it("shows nobody else's requests", async () => {
    const { ask, read } = await setup();
    await ask('ada', testDrive);

    expect(await (await read('ben')).json()).toMatchObject({ total: 0 });
  });

  it('ignores who somebody says they are', async () => {
    const { ask, read } = await setup();

    await ask('ben', { ...testDrive, personId: 'ada', id: 'mine' });

    expect(await (await read('ada')).json()).toMatchObject({ total: 0 });
  });

  it('takes requests from visitors, who have to sign in to read any', async () => {
    const { ask, read } = await setup();

    expect((await ask('', testDrive)).status).toBe(201);
    expect((await read('')).status).toBe(401);
  });

  it('shows only the kind asked for', async () => {
    const { ask, read } = await setup();
    await ask('ada', testDrive);
    await ask('ada', { ...testDrive, kind: 'kits/homes/viewing' });

    const answer = await read('ada', '?kind=kits/homes/viewing');

    expect(await answer.json()).toMatchObject({
      total: 1,
      items: [{ kind: 'kits/homes/viewing' }],
    });
  });

  it.each([
    'kits/spaceships/test-drive',
    'kits/cars',
    'kits/cars/test-drive/more',
    'kits/cars/../secrets',
  ])('refuses %s, which is no form of ours', async (kind) => {
    const { ask } = await setup();

    expect((await ask('ada', { ...testDrive, kind })).status).toBe(422);
  });

  it('refuses a body that is too large', async () => {
    const { ask } = await setup();
    const answers = { message: 'a'.repeat(40_000) };

    expect((await ask('ada', { ...testDrive, answers })).status).toBe(413);
  });

  it('stops somebody who keeps sending', async () => {
    const { ask } = await setup();
    for (let sent = 0; sent < 30; sent++) await ask('ada', testDrive);

    expect((await ask('ada', testDrive)).status).toBe(429);
    expect((await ask('ben', testDrive)).status).toBe(201);
  });
});

/** Who is asking is the first part of the address here, to have several people. */
async function setup() {
  const app = express();
  const store = new RequestStore();
  const visitorOf = ({ baseUrl }: { baseUrl: string }): Visitor => {
    const name = baseUrl.slice('/as-'.length);
    return name ? visitorWith(name) : {};
  };
  for (const name of ['', 'ada', 'ben']) {
    app.use(`/as-${name}`, requestRoutes({ market: 'cars', store, visitorOf }));
  }
  app.use(answerErrors);
  const client = (await startServer(app))();
  return {
    ask: (name: string, body: unknown) =>
      client.send('POST', `/as-${name}`, body),
    read: (name: string, query = '') => client.get(`/as-${name}${query}`),
  };
}
