import {
  Asked,
  DEMO_KEY,
  Row,
  StandIn,
} from '@marketplace/sources/made-up/stand-in';
import { firstTickets, newTicket } from './tickets';
import { firstThreads, newThread } from './threads';

/**
 * Stands in for the support tool as long as a client has none: answers the same requests
 * in the same way, from memory.
 */
export class SupportToolInMemory extends StandIn {
  protected readonly provider = 'support-tool';
  protected readonly start = '/api/v2/';
  protected readonly kinds = {
    tickets: {
      prefix: 'T',
      first: firstTickets,
      fresh: newTicket,
    },
    threads: {
      prefix: 'H',
      first: firstThreads,
      fresh: newThread,
    },
  };

  protected isKnown({ request }: Asked) {
    return (
      request.headers.get('Authorization') === `Basic ${btoa(`${DEMO_KEY}:x`)}`
    );
  }

  protected override page(rows: readonly Row[], url: URL): Response {
    const size = Number(url.searchParams.get('per_page') ?? 40);
    const page = Number(url.searchParams.get('page') ?? 1);
    const next = new URL(url);
    next.searchParams.set('page', String(page + 1));
    const isLast = page * size >= rows.length;
    return Response.json(rows.slice((page - 1) * size, page * size), {
      headers: isLast ? {} : { Link: `<${next}>; rel="next"` },
    });
  }

  protected refuse(status: number, message: string): Response {
    return Response.json({ description: message }, { status });
  }
}
