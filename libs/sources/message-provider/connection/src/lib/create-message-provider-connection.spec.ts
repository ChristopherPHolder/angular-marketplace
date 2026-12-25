import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createMessageProviderConnection } from './create-message-provider-connection';
import type { OutgoingMessage } from './messages';

const harbour = mergeConfiguration({ market: 'harbour' });
const { now } = fixedClock();
const hello: OutgoingMessage = {
  channel: 'EMAIL',
  recipient: { external_id: 'demo:1' },
  subject: 'Hello',
  body: 'Hello Ada',
  tags: ['greeting'],
};

describe(createMessageProviderConnection, () => {
  it('accepts a message, and only once', async () => {
    const account = createMessageProviderConnection({ now }).account(harbour);

    expect(await account.deliver(hello, 'first')).toEqual({
      message_id: 'msg_1',
      state: 'QUEUED',
    });
    expect(await account.deliver(hello, 'first')).toEqual({
      message_id: 'msg_1',
      state: 'DUPLICATE',
    });
    expect(await account.sent()).toEqual([
      { ...hello, message_id: 'msg_1', queued_at: '2026-03-09T12:00:00.000Z' },
    ]);
  });

  it('shows its key the way they want it', async () => {
    const { account, requests } = setup(accepted());

    await account.deliver(hello, 'first');

    expect(Object.fromEntries(requests[0].headers)).toMatchObject({
      authorization: 'Bearer secret',
      'idempotency-key': 'first',
    });
    expect(await requests[0].json()).toEqual({ message: hello });
  });

  it('waits until they listen again, and sends the same key', async () => {
    const inFiveSeconds = String(Date.parse('2026-03-09T12:00:05Z') / 1000);
    const busy = new Response('{}', {
      status: 429,
      headers: { 'X-RateLimit-Reset': inFiveSeconds },
    });
    const { account, requests, waits } = setup(busy, accepted());

    await account.deliver(hello, 'first');

    expect(waits).toEqual([5000]);
    expect(
      requests.map(({ headers }) => headers.get('Idempotency-Key')),
    ).toEqual(['first', 'first']);
  });

  it('passes on why they refused', async () => {
    const { account } = setup(
      Response.json({ error: { detail: 'Not today' } }, { status: 400 }),
    );

    await expect(account.deliver(hello, 'first')).rejects.toMatchObject({
      status: 422,
      message: 'Not today',
    });
  });

  it('is refused with a key they don’t know', async () => {
    const account = createMessageProviderConnection({
      now,
      key: 'guessed',
    }).account(harbour);

    await expect(account.deliver(hello, 'first')).rejects.toMatchObject({
      status: 502,
    });
  });

  it('says so when nobody answers', async () => {
    const account = createMessageProviderConnection({
      fetch: () => Promise.reject(new TypeError('failed')),
    }).account(harbour);

    await expect(account.sent()).rejects.toMatchObject({ status: 0 });
  });
});

const accepted = () =>
  Response.json({ message_id: 'msg_1', state: 'QUEUED' }, { status: 202 });

/** Answers in this order, whatever is asked. */
function setup(...answers: Response[]) {
  const requests: Request[] = [];
  const waits: number[] = [];
  const connection = createMessageProviderConnection({
    fetch: async (input, init) => {
      requests.push(new Request(input, init));
      return answers.shift() ?? new Response(null, { status: 500 });
    },
    key: 'secret',
    now,
    wait: async (milliseconds) => void waits.push(milliseconds),
  });
  return { account: connection.account(harbour), requests, waits };
}
