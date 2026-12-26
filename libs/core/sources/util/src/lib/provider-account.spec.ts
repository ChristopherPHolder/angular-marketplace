import { it } from '@effect/vitest';
import { Effect } from 'effect';
import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { withoutWaiting } from '@marketplace/toolkit/testing';
import { connectProvider } from './provider-connection';
import { PageRequest, ProviderRecords } from './provider-records';

interface Shelf {
  readonly id: string;
}

class ShelfAccount extends ProviderRecords<{ shelves: Shelf }> {
  readonly provider = 'shelf keeper';
  protected readonly address = 'https://shelves.invalid';
  protected readonly firstPage = 'page=1';

  protected headersOf(key: string) {
    return { Key: key };
  }

  protected reasonIn({ reason }: { reason?: string }) {
    return reason;
  }

  protected pageIn(answer: unknown, { ask }: PageRequest) {
    const { items, more } = answer as { items: Shelf[]; more?: boolean };
    return { items, next: more && ask('page=2') };
  }
}

describe(ProviderRecords, () => {
  it.effect('collects every page', () =>
    Effect.gen(function* () {
      const { account, asked } = setup(
        Response.json({ items: [{ id: '1' }], more: true }),
        Response.json({ items: [{ id: '2' }] }),
      );

      expect(yield* account.all('shelves')).toEqual([{ id: '1' }, { id: '2' }]);
      expect(asked).toEqual([
        'https://shelves.invalid/harbour/shelves?page=1',
        'https://shelves.invalid/harbour/shelves?page=2',
      ]);
    }),
  );

  it.effect('waits as long as they ask for, but doesn’t ask forever', () =>
    Effect.gen(function* () {
      const { account } = setup(busy(4), busy(2), busy(1));

      const { answer, waits } = yield* withoutWaiting(
        Effect.flip(account.all('shelves')),
      );

      expect(answer).toMatchObject({ _tag: 'SourceUnavailable', status: 429 });
      expect(waits).toEqual([4000, 2000]);
    }),
  );

  it.effect.each([
    [401, 'SourceUnavailable'],
    [500, 'SourceUnavailable'],
    [400, 'Invalid'],
    [404, 'NotFound'],
  ] as const)(
    'passes on why they refused, and makes a %s a %s',
    ([theirs, ours]) =>
      Effect.gen(function* () {
        const { account } = setup(
          Response.json({ reason: 'Not today' }, { status: theirs }),
        );

        expect(yield* Effect.flip(account.all('shelves'))).toMatchObject({
          _tag: ours,
          message: 'Not today',
        });
      }),
  );

  it.effect('says so when nobody answers', () =>
    Effect.gen(function* () {
      const { account } = setup();

      const error = yield* Effect.flip(account.all('shelves'));

      expect(error).toMatchObject({
        _tag: 'SourceUnavailable',
        message: 'The shelf keeper doesn’t answer',
      });
      expect(error).not.toHaveProperty('status');
    }),
  );
});

const busy = (seconds: number) =>
  new Response(null, {
    status: 429,
    headers: { 'Retry-After': String(seconds) },
  });

/** Answers in this order, and then not at all. */
function setup(...answers: Response[]) {
  const asked: string[] = [];
  const fetch = async (address: RequestInfo | URL) => {
    asked.push(String(address));
    const answer = answers.shift();
    if (!answer) throw new TypeError('failed');
    return answer;
  };
  class NoStandIn {
    readonly key = 'secret';
    readonly fetch = fetch;
    readonly open = () => undefined;
  }
  const connection = connectProvider(ShelfAccount, NoStandIn, { fetch });
  const account = connection.account(mergeConfiguration({ market: 'harbour' }));
  return { account, asked };
}
