// @vitest-environment node
import { Effect } from 'effect';
import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createPluginServer } from '@marketplace/server/testing';
import { createDemoConnection } from '@marketplace/sources/demo/connection';
import { createDemoTicketSource } from '@marketplace/sources/demo/ticket';
import { fixedClock } from '@marketplace/toolkit/testing';
import { venuesServer } from './venues-server';

/** Low Tide, the second evening: more than half of the hall is free. */
const eventId = 'demo:5';

describe('selling places', () => {
  it('gives a seat to one of many who press at the same moment', async () => {
    const { server, seats } = await openHouse();
    const people = Array.from({ length: 30 }, () => server.signedIn('dora'));

    const answers = await Promise.all(
      [...people, anybody(server), server.signedIn('gita')].map((one) =>
        one.post('/place-holds', { eventId, places: [seats[0]] }),
      ),
    );

    const held = answers.filter((one) => one.json().holdCode);
    expect(held).toHaveLength(1);
  });

  it('keeps the code that opens the door until it is paid', async () => {
    const { server, seats } = await openHouse();

    const { tickets, holdCode } = (
      await anybody(server).post('/place-holds', {
        eventId,
        places: [seats[0]],
      })
    ).json();
    const sold = await server
      .signedIn('gita', 'venues.box-office.manage')
      .post(`/place-holds/${holdCode}/tickets`, {
        channel: 'door',
        desk: 'Main desk',
        paidWith: 'cash',
      });

    expect(tickets).toHaveLength(1);
    expect(tickets[0].code).toBeUndefined();
    expect(sold.json().items).toMatchObject([
      {
        status: 'valid',
        channel: 'door',
        desk: 'Main desk',
        paidWith: 'cash',
        code: expect.any(String),
      },
    ]);
    expect(server.audited).toHaveLength(1);
  });

  it('has a seat again once somebody lets it go', async () => {
    const { server, seats } = await openHouse();
    const hold = () =>
      anybody(server).post('/place-holds', { eventId, places: [seats[0]] });
    const { holdCode } = (await hold()).json();
    expect((await hold()).json()).toMatchObject({ gone: [seats[0]] });

    const gone = await anybody(server).delete(`/place-holds/${holdCode}`);

    expect(gone.statusCode).toBe(204);
    expect((await hold()).json().holdCode).toBeTruthy();
  });

  it('stops somebody who holds more and more', async () => {
    const { server, seats } = await openHouse({ ticketsEach: 2 });
    const dora = server.signedIn('dora');
    await dora.post('/place-holds', { eventId, places: seats.slice(0, 2) });

    const more = await dora.post('/place-holds', {
      eventId,
      places: [seats[2]],
    });

    expect(more.statusCode).toBe(409);
  });

  it('gives no tickets to people who only say that they paid', async () => {
    const { server, seats } = await openHouse();
    const dora = server.signedIn('dora');
    const { holdCode } = (
      await dora.post('/place-holds', { eventId, places: [seats[0]] })
    ).json();

    const answer = await dora.post(`/place-holds/${holdCode}/tickets`, {});

    expect(answer.statusCode).toBe(403);
  });
});

describe('letting people in', () => {
  it('opens once for each ticket, at whichever door', async () => {
    const { server, seats } = await openHouse();
    const code = await sellOne(server, seats[0]);
    const door = server.signedIn('gita', 'venues.entry.manage');
    const scan = (id: string, gate: string) =>
      door.post('/admissions', {
        eventId,
        scans: [{ id, code, gate, at: '2026-03-09T18:00:00Z' }],
      });

    const answers = await Promise.all([scan('1', 'North'), scan('2', 'South')]);

    expect(answers.map((one) => one.json().items[0].result)).toEqual([
      'welcome',
      'already-inside',
    ]);
  });

  it('says the same again when an answer got lost', async () => {
    const { server, seats } = await openHouse();
    const code = await sellOne(server, seats[0]);
    const door = server.signedIn('gita', 'venues.entry.manage');
    const scans = [
      { id: 'a', code: code.toLowerCase(), at: '2026-03-09T18:00:00Z' },
      { id: 'b', code: 'nothing', at: '2026-03-09T18:01:00Z' },
    ];

    await door.post('/admissions', { eventId, scans });
    const again = await door.post('/admissions', { eventId, scans });

    expect(again.json().items).toMatchObject([
      { scanId: 'a', result: 'welcome' },
      { scanId: 'b', result: 'unknown' },
    ]);
  });

  it('is only for people who work at the door', async () => {
    const { server } = await openHouse();

    const answer = await server.signedIn('dora').post('/admissions', {
      eventId,
      scans: [{ id: 'a', code: 'x', at: '2026-03-09T18:00:00Z' }],
    });

    expect(answer.statusCode).toBe(403);
  });
});

type Server = Awaited<ReturnType<typeof openHouse>>['server'];

/** Not signed in. A browser has its token from the page. */
function anybody(server: Server) {
  const client = server.visitor();
  client.cookies['XSRF-TOKEN'] = 'token';
  return client;
}

async function sellOne(server: Server, seat: string): Promise<string> {
  const desk = server.signedIn('gita', 'venues.box-office.manage');
  const { holdCode } = (
    await desk.post('/place-holds', { eventId, places: [seat] })
  ).json();
  const sold = await desk.post(`/place-holds/${holdCode}/tickets`, {});
  return sold.json().items[0].code;
}

/** With the demo's own desk, because who comes first is decided there. */
async function openHouse({ ticketsEach = 8 } = {}) {
  const firstDay = fixedClock().now();
  vi.useFakeTimers({ toFake: ['Date'], now: firstDay });
  onTestFinished(() => void vi.useRealTimers());
  const tickets = createDemoTicketSource(
    mergeConfiguration({ market: 'harbour', name: 'Harbour' }),
    createDemoConnection({ firstDay }),
  );
  const { items } = await Effect.runPromise(
    tickets.list({ filters: { eventId }, pageSize: 5000 }),
  );
  const sold = new Set(items.map(({ placeId }) => placeId));
  const server = await createPluginServer(venuesServer, {
    items: { 'venue-event': [{ id: eventId, ticketsEach } as { id: string }] },
    services: { ticket: tickets },
  });
  return {
    server,
    /** In the first row of the stalls, and nobody has bought them. */
    seats: Array.from({ length: 14 }, (_, at) => `A/1/${at + 1}`).filter(
      (id) => !sold.has(id),
    ),
  };
}
