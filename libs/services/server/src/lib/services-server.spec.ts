// @vitest-environment node
import { bookingMother } from '@marketplace/entities/booking/testing';
import { listingMother } from '@marketplace/entities/listing/testing';
import { quoteMother } from '@marketplace/entities/quote/testing';
import { createPluginServer } from '@marketplace/server/testing';
import { servicesServer } from './services-server';

describe('servicesServer', () => {
  it('works the price out again, whatever a browser says', async () => {
    const { signedIn } = await createServer();

    const answer = await signedIn('ada').post('/offers/insurance', {
      listingId: VAN.id,
      choice: INSURED,
    });

    // 1,000 × 9 % less 10 % for the excess: 81 a year.
    expect(answer.statusCode).toBe(201);
    expect(answer.json()).toMatchObject({
      status: 'offered',
      customerId: 'demo:ada',
      listingId: VAN.id,
      total: { amount: 81, currency: 'EUR' },
      monthly: { amount: 6.75 },
      validUntil: '2026-03-23',
    });
    const withPrice = await signedIn('ada').post('/offers/insurance', {
      choice: { ...INSURED, monthly: 1 },
    });
    expect(withPrice.json().total.amount).toBe(81);
  });

  it('refuses to lend what somebody can’t pay back', async () => {
    const { signedIn } = await createServer();
    const ask = async (income: number) => {
      const answer = await signedIn('ada').post('/offers/loan', {
        choice: { ...LOAN, income },
      });
      return answer.json().status;
    };

    expect(await ask(4000)).toBe('offered');
    expect(await ask(1300)).toBe('declined');
  });

  it('drives nowhere it doesn’t know, and carries no houses', async () => {
    const { signedIn } = await createServer();
    const ask = async (changes: object) =>
      (
        await signedIn('ada').post('/offers/transport', {
          choice: { ...TRANSPORT, ...changes },
        })
      ).statusCode;

    expect(await ask({})).toBe(201);
    expect(await ask({ to: 'Somewhere' })).toBe(422);
    expect(await ask({ kilograms: 90_000 })).toBe(400);
  });

  it('shows what stands behind an offer only to whom it was made', async () => {
    const { signedIn, visitor } = await createServer();
    const { id } = (
      await signedIn('ada').post('/offers/paperwork', {
        choice: { job: 'take-off' },
      })
    ).json();

    const own = await signedIn('ada').get(`/files/${id}`);

    expect(own.json()).toMatchObject({ choice: { job: 'take-off' } });
    expect((await signedIn('ben').get(`/files/${id}`)).statusCode).toBe(404);
    expect((await visitor().get(`/files/${id}`)).statusCode).toBe(401);
  });

  it('pays for a damage what the cover says', async () => {
    const { signedIn } = await createServer();
    const damage = {
      risk: 'Theft',
      happenedOn: '2026-03-01',
      cost: 600,
      text: 'From the yard',
    };

    // An offer from before knows what it is probably about: worth 1,000.
    const answer = await signedIn('ada').post(
      `/files/${POLICY.id}/damages`,
      damage,
    );

    expect(answer.json().damages).toMatchObject([{ cost: 600, pays: 450 }]);
    const tomorrow = await signedIn('ada').post(`/files/${POLICY.id}/damages`, {
      ...damage,
      happenedOn: '2026-03-10',
    });
    expect(tomorrow.statusCode).toBe(422);
  });

  it('keeps the latest of each paper', async () => {
    const { signedIn } = await createServer();
    const { id } = (
      await signedIn('ada').post('/offers/paperwork', {
        choice: { job: 'take-off' },
      })
    ).json();
    const hand = (paper: string, file: string) =>
      signedIn('ada').post(`/files/${id}/papers`, { paper, file });

    await hand('Your identity card', 'dark.jpg');
    const answer = await hand('Your identity card', 'bright.jpg');

    expect(answer.json().handedIn).toEqual([
      { paper: 'Your identity card', file: 'bright.jpg', day: '2026-03-09' },
    ]);
    expect((await hand('A love letter', 'x.txt')).statusCode).toBe(422);
  });

  it('sends one inspector at a time', async () => {
    const { signedIn, visitor } = await createServer();
    const book = (time: string) =>
      signedIn('ada').post('/inspections', {
        plan: 'check',
        listingId: VAN.id,
        day: '2026-03-10',
        time,
      });

    const booked = await book('09:00');

    expect(booked.json()).toMatchObject({
      kind: 'appointment',
      status: 'confirmed',
      total: { amount: 189 },
      startsAt: '2026-03-10T09:00:00.000Z',
      endsAt: '2026-03-10T10:30:00.000Z',
    });
    expect((await book('10:00')).statusCode).toBe(409);
    expect((await book('10:30')).statusCode).toBe(201);
    const visits = (await visitor().get('/visits?day=2026-03-10')).json();
    expect(visits).toHaveLength(2);
    expect(JSON.stringify(visits)).not.toContain('ada');
  });

  it('has a report once the inspector was there', async () => {
    const { signedIn } = await createServer();
    const report = (name: 'ada' | 'ben', id: string) =>
      signedIn(name).get(`/inspections/${id}/report`);

    expect((await report('ada', PAST.id)).json()).toMatchObject({
      inspector: 'Tarnwick Institute',
      inspectedAt: PAST.endsAt,
      outline: 'item',
    });
    expect((await report('ada', AHEAD.id)).statusCode).toBe(404);
    expect((await report('ben', PAST.id)).statusCode).toBe(404);
  });

  function createServer() {
    vi.useFakeTimers({
      toFake: ['Date'],
      now: Date.parse('2026-03-09T12:00Z'),
    });
    onTestFinished(() => void vi.useRealTimers());
    return createPluginServer(servicesServer, {
      items: {
        listing: [VAN],
        quote: [POLICY],
        booking: [PAST, AHEAD],
      },
    });
  }
});

const VAN = listingMother.build({
  id: 'demo:van',
  status: 'live',
  price: { amount: 1000, currency: 'EUR' },
  attributes: {},
});
const POLICY = quoteMother.build({
  id: 'demo:policy',
  kind: 'insurance',
  status: 'accepted',
  customerId: 'demo:ada',
  listingId: VAN.id,
});
const visit = {
  kind: 'appointment',
  status: 'confirmed',
  guestId: 'demo:ada',
  listingId: VAN.id,
} as const;
const PAST = bookingMother.build({
  ...visit,
  id: 'demo:past',
  startsAt: '2026-03-02T09:00:00Z',
  endsAt: '2026-03-02T10:00:00Z',
});
const AHEAD = bookingMother.build({
  ...visit,
  id: 'demo:ahead',
  startsAt: '2026-03-12T09:00:00Z',
  endsAt: '2026-03-12T10:00:00Z',
});
const INSURED = {
  cover: 'Comfort',
  kind: 'device',
  worth: 1000,
  claims: 0,
  excess: 150,
};
const LOAN = {
  price: 12_000,
  down: 2000,
  months: 48,
  lender: '',
  way: 'equal',
  extra: 0,
  costs: 1100,
  loans: 0,
};
const TRANSPORT = {
  from: 'Harbour@47,9',
  to: 'Mill lane 4@48,9',
  kilograms: 80,
  canRoll: true,
  hasStairs: false,
  service: 'day',
  day: '',
};
