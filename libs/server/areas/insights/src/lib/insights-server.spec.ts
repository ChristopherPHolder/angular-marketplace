// @vitest-environment node
import { orderMother } from '@marketplace/entities/order/testing';
import { createPluginServer } from '@marketplace/server/testing';
import { insightsServer } from './insights-server';

const MAY = 'insights.exports.view';
/** The shop Ben sells for. */
const sellerId = 'demo:kicks';

describe('insightsServer', () => {
  it("gives a seller their own orders, and nobody else's", async () => {
    const server = await createServer([
      orderMother.build({ id: 'demo:1', number: 'A-1', sellerId }),
      orderMother.build({
        id: 'demo:2',
        number: 'B-2',
        sellerId: 'demo:other',
      }),
    ]);

    const answer = await server.signedIn('ben', MAY).get('/orders.csv');

    expect(answer.statusCode).toBe(200);
    expect(answer.headers['content-type']).toContain('text/csv');
    expect(answer.body).toContain('"A-1"');
    expect(answer.body).not.toContain('"B-2"');
  });

  it('takes only the days asked for', async () => {
    const server = await createServer([
      orderMother.build({
        number: 'EARLY',
        sellerId,
        placedAt: '2026-02-28T23:00:00Z',
      }),
      orderMother.build({
        number: 'LAST',
        sellerId,
        placedAt: '2026-03-31T18:00:00Z',
      }),
    ]);

    const { body } = await server
      .signedIn('ben', MAY)
      .get('/orders.csv?from=2026-03-01&to=2026-03-31');

    expect(body).toContain('LAST');
    expect(body).not.toContain('EARLY');
  });

  it('refuses visitors, sellers without the permission, and staff', async () => {
    const server = await createServer([orderMother.build({ sellerId })]);

    const statusFor = async (client: ReturnType<typeof server.visitor>) =>
      (await client.get('/orders.csv')).statusCode;

    expect(await statusFor(server.visitor())).toBe(401);
    expect(await statusFor(server.signedIn('ben'))).toBe(403);
    expect(await statusFor(server.signedIn('gita', MAY))).toBe(403);
  });

  it('refuses a day that is none', async () => {
    const server = await createServer([]);

    const answer = await server
      .signedIn('ben', MAY)
      .get('/orders.csv?from=yesterday');

    expect(answer.statusCode).toBe(400);
  });

  it('never lets a name run as a formula', async () => {
    const buyerName = '=HYPERLINK("https://example.com")';
    const server = await createServer([
      orderMother.build({ buyerName, sellerId }),
    ]);

    const { body } = await server.signedIn('ben', MAY).get('/orders.csv');

    expect(body).toContain(`"'=HYPERLINK(""https://example.com"")"`);
  });

  const createServer = (order: ReturnType<typeof orderMother.list>) =>
    createPluginServer(insightsServer, { items: { order } });
});
