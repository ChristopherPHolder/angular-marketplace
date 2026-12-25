import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { PageRequest, ProviderRecords } from './provider-account';
import { connectProvider } from './provider-connection';

interface Shelf {
  readonly id: string;
}

class ShelfAccount extends ProviderRecords<{ shelves: Shelf }> {
  readonly provider = 'shelf keeper';
  protected readonly address = 'https://shelves.invalid';
  protected readonly firstPage = 'page=1';

  protected headersOf() {
    return { Key: this.reach.key };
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
  it('collects every page', async () => {
    const { account, asked } = setup(
      Response.json({ items: [{ id: '1' }], more: true }),
      Response.json({ items: [{ id: '2' }] }),
    );

    expect(await account.all('shelves')).toEqual([{ id: '1' }, { id: '2' }]);
    expect(asked).toEqual([
      'https://shelves.invalid/harbour/shelves?page=1',
      'https://shelves.invalid/harbour/shelves?page=2',
    ]);
  });

  it('waits as long as they ask for, but doesn’t ask forever', async () => {
    const { account, waits } = setup(busy(4), busy(2), busy(1));

    await expect(account.all('shelves')).rejects.toMatchObject({ status: 503 });
    expect(waits).toEqual([4000, 2000]);
  });

  it.each([
    [401, 502],
    [500, 502],
    [400, 422],
    [404, 404],
  ])(
    'passes on why they refused, and makes a %s a %s',
    async (theirs, ours) => {
      const { account } = setup(
        Response.json({ reason: 'Not today' }, { status: theirs }),
      );

      await expect(account.all('shelves')).rejects.toMatchObject({
        status: ours,
        message: 'Not today',
      });
    },
  );

  it('says so when nobody answers', async () => {
    const { account } = setup();

    await expect(account.all('shelves')).rejects.toMatchObject({
      status: 0,
      message: 'The shelf keeper doesn’t answer',
    });
  });
});

const busy = (seconds: number) =>
  new Response(null, {
    status: 429,
    headers: { 'Retry-After': String(seconds) },
  });

/** Answers in this order, and then not at all. */
function setup(...answers: Response[]) {
  const asked: string[] = [];
  const waits: number[] = [];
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
  const connection = connectProvider(ShelfAccount, NoStandIn, {
    fetch,
    wait: async (milliseconds) => void waits.push(milliseconds),
  });
  const account = connection.account(mergeConfiguration({ market: 'harbour' }));
  return { account, asked, waits };
}
