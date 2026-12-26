import { it } from '@effect/vitest';
import { Effect, Redacted } from 'effect';
import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { fixedClock, withoutWaiting } from '@marketplace/toolkit/testing';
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
  it.effect('accepts a message, and only once', () =>
    Effect.gen(function* () {
      const account = createMessageProviderConnection({ now }).account(harbour);

      expect(yield* account.deliver(hello, 'first')).toEqual({
        message_id: 'msg_1',
        state: 'QUEUED',
      });
      expect(yield* account.deliver(hello, 'first')).toEqual({
        message_id: 'msg_1',
        state: 'DUPLICATE',
      });
      expect(yield* account.sent()).toEqual([
        {
          ...hello,
          message_id: 'msg_1',
          queued_at: '2026-03-09T12:00:00.000Z',
        },
      ]);
    }),
  );

  it.effect('shows its key the way they want it', () =>
    Effect.gen(function* () {
      const { account, requests } = setup(accepted());

      yield* account.deliver(hello, 'first');

      expect(Object.fromEntries(requests[0].headers)).toMatchObject({
        authorization: 'Bearer secret',
        'idempotency-key': 'first',
      });
      expect(yield* Effect.promise(() => requests[0].json())).toEqual({
        message: hello,
      });
    }),
  );

  it.effect('waits until they listen again, and sends the same key', () =>
    Effect.gen(function* () {
      const inFiveSeconds = String(Date.parse('2026-03-09T12:00:05Z') / 1000);
      const busy = new Response('{}', {
        status: 429,
        headers: { 'X-RateLimit-Reset': inFiveSeconds },
      });
      const { account, requests } = setup(busy, accepted());

      const { waits } = yield* withoutWaiting(account.deliver(hello, 'first'));

      expect(waits).toEqual([5000]);
      expect(
        requests.map(({ headers }) => headers.get('Idempotency-Key')),
      ).toEqual(['first', 'first']);
    }),
  );

  it.effect('passes on why they refused', () =>
    Effect.gen(function* () {
      const { account } = setup(
        Response.json({ error: { detail: 'Not today' } }, { status: 400 }),
      );

      expect(yield* Effect.flip(account.deliver(hello, 'first'))).toMatchObject(
        {
          _tag: 'Invalid',
          message: 'Not today',
        },
      );
    }),
  );
});

const accepted = () =>
  Response.json({ message_id: 'msg_1', state: 'QUEUED' }, { status: 202 });

/** Answers in this order, whatever is asked. */
function setup(...answers: Response[]) {
  const requests: Request[] = [];
  const connection = createMessageProviderConnection({
    fetch: async (input, init) => {
      requests.push(new Request(input, init));
      return answers.shift() ?? new Response(null, { status: 500 });
    },
    key: Redacted.make('secret'),
    now,
  });
  return { account: connection.account(harbour), requests };
}
