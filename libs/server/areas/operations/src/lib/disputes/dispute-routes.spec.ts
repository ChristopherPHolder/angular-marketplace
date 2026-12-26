// @vitest-environment node
import { claimMother } from '@marketplace/entities/claim/testing';
import type { Payment } from '@marketplace/entities/payment/model';
import { paymentMother } from '@marketplace/entities/payment/testing';
import { createPluginServer } from '@marketplace/server/testing';
import { operationsServer } from '../operations-server';

const DECIDE = 'operations.disputes.manage';
const EUR = (amount: number) => ({ amount, currency: 'EUR' });
const URL = '/disputes/decisions/demo:1';

describe('disputeRoutes', () => {
  it('gives everything back', async () => {
    const { decide, claim, payment } = await setup();

    const answer = await decide({ outcome: 'buyer', words: 'All of it.' });

    expect(answer.statusCode).toBe(200);
    expect(await claim()).toMatchObject({
      status: 'decided',
      decision: 'All of it.',
    });
    // The claim is about a part of the order.
    expect(await payment()).toMatchObject({
      status: 'partly-refunded',
      refunded: EUR(80),
    });
  });

  it('shares it, on top of what went back before', async () => {
    const { decide, payment } = await setup({
      status: 'partly-refunded',
      refunded: EUR(10),
    });

    await decide({ outcome: 'split', share: 25, words: 'A part of it.' });

    expect(await payment()).toMatchObject({ refunded: EUR(30) });
  });

  it('never gives back more than was paid', async () => {
    const { decide, payment } = await setup({ amount: EUR(50) });

    await decide({ outcome: 'buyer', words: 'All of it.' });

    expect(await payment()).toMatchObject({
      status: 'refunded',
      refunded: EUR(50),
    });
  });

  it('leaves the money where it is when the seller is right', async () => {
    const { decide, payment } = await setup();

    await decide({ outcome: 'seller', words: 'It arrived.' });

    expect(await payment()).toMatchObject({ status: 'paid' });
  });

  it('decides once, also when two people click at the same moment', async () => {
    const { decide, payment } = await setup();
    const decision = { outcome: 'buyer', words: 'All of it.' };

    const answers = await Promise.all([decide(decision), decide(decision)]);

    expect(answers.map(({ statusCode }) => statusCode).toSorted()).toEqual([
      200, 409,
    ]);
    expect(await payment()).toMatchObject({ refunded: EUR(80) });
  });

  it('leaves the claim open while the bank looks into the payment', async () => {
    const { decide, claim } = await setup({ status: 'disputed' });

    const answer = await decide({
      outcome: 'split',
      share: 50,
      words: 'Half of it.',
    });

    expect(answer.statusCode).toBe(409);
    expect(await claim()).toMatchObject({ status: 'escalated' });
  });

  it.each([
    // A visitor has no page to send this from.
    ['a visitor', 403, undefined],
    ['the buyer', 403, 'ada'],
    ['a seller', 403, 'ben'],
    ['people who only look', 403, 'gita'],
  ] as const)('does not let %s decide', async (_, status, name) => {
    const { server, claim } = await setup();
    const client = name
      ? server.signedIn(name, ...(name === 'gita' ? [VIEW] : []))
      : server.visitor();

    const answer = await client.post(URL, { outcome: 'buyer', words: 'Mine.' });

    expect(answer.statusCode).toBe(status);
    expect(await claim()).toMatchObject({ status: 'escalated' });
  });

  async function setup(changes: Partial<Payment> = {}) {
    const server = await createPluginServer(operationsServer, {
      items: {
        claim: [
          claimMother.build({
            id: 'demo:1',
            orderId: 'demo:7',
            status: 'escalated',
            amount: EUR(80),
          }),
        ],
        payment: [
          paymentMother.build({
            id: 'demo:1',
            orderId: 'demo:7',
            status: 'paid',
            amount: EUR(100),
            refunded: undefined,
            ...changes,
          }),
        ],
      },
    });
    const dora = server.signedIn('dora', DECIDE);
    return {
      server,
      decide: (decision: Readonly<Record<string, unknown>>) =>
        dora.post(URL, decision),
      claim: () => server.run(server.data.findOne('claim', 'demo:1')),
      payment: () => server.run(server.data.findOne('payment', 'demo:1')),
    };
  }
});

const VIEW = 'operations.disputes.view';
