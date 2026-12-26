// @vitest-environment node
import { orderMother } from '@marketplace/entities/order/testing';
import { Payment } from '@marketplace/entities/payment/model';
import { paymentMother } from '@marketplace/entities/payment/testing';
import { userMother } from '@marketplace/entities/user/testing';
import {
  FRAUD_RULES_DEFAULTS,
  FraudCase,
  FraudFile,
} from '@marketplace/operations/fraud/util';
import { createPluginServer } from '@marketplace/server/testing';
import { operationsServer } from '../operations-server';

const VIEW = 'operations.fraud.view';
const NIA = '/fraud/cases/demo:nia';
const HOUR = 3_600_000;

describe('fraud', () => {
  it('finds accounts that share a card, the worst first', async () => {
    const { hugo } = await setup();

    const cases = (await hugo.get('/fraud/cases')).json() as FraudCase[];

    expect(cases.map(({ name, score }) => [name, score])).toEqual([
      ['Nia', 75],
      ['Otto', 40],
    ]);
    expect(cases[0]).toMatchObject({
      status: 'open',
      atStake: { amount: 400 },
      hits: [{ id: 'shared-means' }, { id: 'bank-doubts' }],
    });
  });

  it('shows whom an account is connected with', async () => {
    const { hugo } = await setup();

    const { connections, payments } = (await hugo.get(NIA)).json() as FraudFile;

    expect(connections.accounts.map(({ name }) => name)).toEqual([
      'Nia',
      'Otto',
    ]);
    expect(connections.things).toMatchObject([{ name: 'Card ending in 4207' }]);
    expect(payments).toHaveLength(1);
  });

  it('stops the payments of somebody who is blocked', async () => {
    const { server, hugo } = await setup();

    const answer = await hugo.post(`${NIA}/decisions`, {
      verdict: 'block',
      reason: 'The card was stolen',
    });

    expect(answer.json()).toMatchObject({
      status: 'blocked',
      atStake: { amount: 0 },
      decided: { reason: 'The card was stolen', byName: 'Hugo' },
    });
    await expect(
      server.run(server.data.findOne('payment', 'demo:1')),
    ).resolves.toMatchObject({ status: 'cancelled' });
    expect(server.audited).toMatchObject([
      { who: 'Hugo', did: 'Blocked for fraud: The card was stolen' },
    ]);
  });

  it('leaves somebody alone who is fine, until something new happens', async () => {
    const { server, hugo } = await setup();
    const names = async () =>
      ((await hugo.get('/fraud/cases')).json() as FraudCase[])
        .filter(({ status }) => status === 'open')
        .map(({ name }) => name);
    await hugo.post(`${NIA}/decisions`, {
      verdict: 'fine',
      reason: 'A family',
    });

    expect(await names()).toEqual(['Otto']);

    const createdAt = new Date(Date.now() + HOUR).toISOString();
    const another = payment('demo:9', 'demo:nia', { createdAt });
    await server.run(server.data.create('payment', { ...another }, {}));
    expect(await names()).toContain('Nia');
  });

  it('says who looks after a case', async () => {
    const { hugo } = await setup();

    const taken = await hugo.put(`${NIA}/taker`, {});
    await hugo.delete(`${NIA}/taker`);
    const given = await hugo.get(NIA);

    expect(taken.json()).toMatchObject({ handledByName: 'Hugo' });
    expect(given.json()).not.toHaveProperty('handledByName');
  });

  it('looks at everything again after the rules change', async () => {
    const { hugo } = await setup();

    await hugo.put('/fraud/rules', { ...FRAUD_RULES_DEFAULTS, lookFrom: 90 });

    expect((await hugo.get('/fraud/cases')).json()).toEqual([]);
  });

  it.each([
    ['a visitor', 401, undefined],
    ['a buyer', 403, 'ada'],
    ['a seller', 403, 'ben'],
    ['staff for something else', 403, 'dora'],
  ] as const)('tells nothing to %s', async (_, status, name) => {
    const { server } = await setup();
    const client = name ? server.signedIn(name) : server.visitor();

    for (const path of ['/cases', '/cases/demo:nia', '/rules', '/past']) {
      expect((await client.get(`/fraud${path}`)).statusCode).toBe(status);
    }
  });

  it('lets people who only look change nothing', async () => {
    const { server } = await setup();
    const gita = server.signedIn('gita', VIEW);

    const answers = [
      await gita.put(`${NIA}/taker`, {}),
      await gita.put('/fraud/rules', FRAUD_RULES_DEFAULTS),
      await gita.post(`${NIA}/decisions`, { verdict: 'fine', reason: 'Mine' }),
      await gita.get('/fraud/past'),
    ];

    expect((await gita.get('/fraud/cases')).statusCode).toBe(200);
    expect(answers.map(({ statusCode }) => statusCode)).toEqual([
      403, 403, 403, 403,
    ]);
  });

  it('lets nobody decide about themselves', async () => {
    const { hugo } = await setup();

    const answer = await hugo.post('/fraud/cases/demo:hugo/decisions', {
      verdict: 'fine',
      reason: 'It was me',
    });

    expect(answer.statusCode).toBe(403);
  });

  async function setup() {
    const server = await createPluginServer(operationsServer, {
      items: {
        user: [
          person('demo:nia', 'Nia'),
          person('demo:otto', 'Otto'),
          person('demo:pia', 'Pia'),
          person('demo:hugo', 'Hugo'),
        ],
        order: [orderMother.build({ id: 'demo:1' })],
        address: [],
        payment: [
          payment('demo:1', 'demo:nia', {
            risk: 90,
            amount: { amount: 400, currency: 'EUR' },
            status: 'authorized',
          }),
          payment('demo:2', 'demo:otto'),
          payment('demo:3', 'demo:pia', { methodText: 'Card ending in 1111' }),
          payment('demo:4', 'demo:hugo', { methodText: 'Card ending in 2222' }),
        ],
      },
    });
    const hugo = server.signedIn('hugo');
    await hugo.put('/fraud/rules', { ...FRAUD_RULES_DEFAULTS, lookFrom: 40 });
    server.audited.length = 0;
    return { server, hugo };
  }
});

const person = (id: string, name: string) =>
  userMother.build({
    id,
    name,
    status: 'active',
    phone: undefined,
    joinedAt: '2020-03-01T10:00:00Z',
  });

function payment(
  id: string,
  payerId: string,
  changes: Partial<Payment> = {},
): Payment {
  return paymentMother.build({
    id,
    payerId,
    orderId: undefined,
    status: 'paid',
    method: 'card',
    methodText: 'Card ending in 4207',
    risk: 5,
    amount: { amount: 40, currency: 'EUR' },
    createdAt: new Date(Date.now() - 30 * HOUR).toISOString(),
    ...changes,
  });
}
