import type { ProviderStandIn } from '@marketplace/core/sources/util';
import { DEMO_KEY } from '@marketplace/sources/made-up/stand-in';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import { makeWorld } from '@marketplace/sources/made-up/world';
import { answerTo } from './answer-to';
import type { SearchQuestion } from './questions';
import { SearchRecord, isFindable, toSearchRecord } from './search-record';

/**
 * Stands in for the search engine as long as a client has none: answers the same
 * requests in the same way, from memory.
 */
export class SearchEngineInMemory implements ProviderStandIn {
  readonly key = DEMO_KEY;
  private readonly indexes = new Map<string, readonly SearchRecord[]>();
  private tasks = 0;

  constructor(private readonly now: () => Date) {}

  /** Knows what is in the demo until it is filled with something else. */
  open(market: MarketConfiguration): void {
    if (this.indexes.has(market.market)) return;
    const listings = makeWorld(market, this.now()).listings.filter(isFindable);
    this.indexes.set(
      market.market,
      listings.map((listing) => toSearchRecord(listing, market)),
    );
  }

  readonly fetch: typeof globalThis.fetch = async (input, init) => {
    const request = new Request(input, init);
    const [kind = '', name = '', action] = new URL(request.url).pathname
      .slice(3)
      .split('/')
      .map(decodeURIComponent);

    if (request.headers.get('X-Search-Key') !== DEMO_KEY)
      return refuse(403, 'This key is not known');
    if (kind === 'tasks') return Response.json({ status: 'done' });
    if (kind !== 'indexes') return refuse(404, 'There is nothing here');
    if (request.method === 'DELETE') {
      this.indexes.delete(name);
      return this.promise();
    }
    const body = (await request.json()) as unknown;
    const records = this.indexes.get(name) ?? [];
    switch (action) {
      case 'query':
        return Response.json(answerTo(body as SearchQuestion, records));
      case 'suggest':
        return Response.json({
          phrases: phrasesLike(body as Suggestion, records),
        });
      case 'batch':
        this.indexes.set(name, [
          ...records,
          ...(body as { records: readonly SearchRecord[] }).records,
        ]);
        return this.promise();
      case 'move':
        this.indexes.set((body as { to: string }).to, records);
        this.indexes.delete(name);
        return this.promise();
      default:
        return refuse(404, 'There is nothing here');
    }
  };

  /** The real one needs a moment for this. */
  private promise(): Response {
    return Response.json({ task: ++this.tasks }, { status: 202 });
  }
}

interface Suggestion {
  readonly prefix: string;
  readonly limit: number;
}

/** What has a word that starts like this, the most common first. */
function phrasesLike(
  { prefix, limit }: Suggestion,
  records: readonly SearchRecord[],
): readonly string[] {
  const start = ` ${prefix.toLowerCase()}`;
  const counts = new Map<string, number>();
  for (const phrase of records.flatMap(({ phrases }) => phrases)) {
    if (` ${phrase.toLowerCase()}`.includes(start))
      counts.set(phrase, (counts.get(phrase) ?? 0) + 1);
  }
  return [...counts]
    .sort(
      ([one, many], [other, more]) => more - many || one.localeCompare(other),
    )
    .slice(0, limit)
    .map(([phrase]) => phrase);
}

function refuse(status: number, message: string): Response {
  return Response.json({ message }, { status });
}
