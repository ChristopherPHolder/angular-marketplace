import type { ProviderStandIn } from '@marketplace/core/sources/util';
import { DEMO_KEY } from '@marketplace/sources/made-up/stand-in';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import { makeWorld } from '@marketplace/sources/made-up/world';
import type { OutgoingMessage, SentMessage } from './messages';

/** An outbox nobody empties must not grow forever. */
const MOST = 200;

interface Outbox {
  /** Whom they know how to reach. */
  readonly people: ReadonlySet<string>;
  readonly messages: readonly SentMessage[];
  /** What they accepted already, by the key it came with. */
  readonly accepted: ReadonlyMap<string, string>;
}

/**
 * Stands in for the message provider as long as a client has none. Accepts messages in
 * the same way, and never sends any.
 */
export class MessageProviderInMemory implements ProviderStandIn {
  readonly key = DEMO_KEY;
  private readonly outboxes = new Map<string, Outbox>();

  constructor(private readonly now: () => Date) {}

  open(market: MarketConfiguration): void {
    if (this.outboxes.has(market.market)) return;
    const people = new Set(
      makeWorld(market, this.now()).people.map(({ id }) => id),
    );
    this.outboxes.set(market.market, {
      people,
      messages: [],
      accepted: new Map(),
    });
  }

  readonly fetch: typeof globalThis.fetch = async (input, init) => {
    const request = new Request(input, init);
    const [market = ''] = new URL(request.url).pathname
      .slice(4)
      .split('/')
      .map(decodeURIComponent);

    if (request.headers.get('Authorization') !== `Bearer ${DEMO_KEY}`)
      return refuse(401, 'This key is not known');
    const outbox = this.outboxes.get(market);
    if (!outbox) return refuse(404, 'There is nothing here');
    if (request.method === 'GET')
      return Response.json({ messages: outbox.messages });

    const { message } = (await request.json()) as { message: OutgoingMessage };
    const { external_id: person } = message.recipient;
    if (!outbox.people.has(person))
      return refuse(404, `Nobody told us how to reach ${person}`);
    if (!message.body) return refuse(400, 'There is nothing in this message');
    return this.accept(
      market,
      outbox,
      message,
      request.headers.get('Idempotency-Key'),
    );
  };

  private accept(
    market: string,
    outbox: Outbox,
    message: OutgoingMessage,
    key: string | null,
  ): Response {
    const known = key && outbox.accepted.get(key);
    if (known) return Response.json({ message_id: known, state: 'DUPLICATE' });
    const id = `msg_${outbox.accepted.size + 1}`;
    const sent = {
      ...message,
      message_id: id,
      queued_at: this.now().toISOString(),
    };
    this.outboxes.set(market, {
      ...outbox,
      messages: [sent, ...outbox.messages].slice(0, MOST),
      accepted: new Map([...outbox.accepted, [key ?? id, id]]),
    });
    return Response.json({ message_id: id, state: 'QUEUED' }, { status: 202 });
  }
}

function refuse(status: number, detail: string): Response {
  return Response.json({ error: { detail } }, { status });
}
