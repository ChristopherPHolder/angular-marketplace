import { Effect } from 'effect';
import {
  Asked,
  DEMO_KEY,
  Row,
  StandIn,
} from '@marketplace/sources/made-up/stand-in';
import { firstProposals, newProposal } from './proposals';
import { firstAdvances } from './advances';
import { signatureOf } from './signature';

const PAGE = 20;

/**
 * Stands in for the finance provider as long as a client has none: answers the same requests
 * in the same way, from memory.
 */
export class FinanceProviderInMemory extends StandIn {
  protected readonly provider = 'finance-provider';
  protected readonly start = '/partner/v1/';
  protected readonly kinds = {
    proposals: {
      prefix: 'FP-',
      first: firstProposals,
      fresh: newProposal,
    },
    advances: { prefix: 'FA-', first: firstAdvances },
  };

  protected async isKnown({ request, url }: Asked) {
    return (
      request.headers.get('X-Signature') ===
      (await Effect.runPromise(
        signatureOf(
          DEMO_KEY,
          `${request.method} ${url.pathname.slice('/partner/v1'.length)}${url.search}`,
        ),
      ))
    );
  }

  protected override page(rows: readonly Row[], url: URL): Response {
    const start = Number(url.searchParams.get('pageToken') || 0);
    const end = start + PAGE;
    return Response.json({
      items: rows.slice(start, end),
      ...(end < rows.length && { nextPageToken: String(end) }),
    });
  }

  protected refuse(status: number, message: string): Response {
    return Response.json(
      { type: 'about:blank', title: 'Refused', status, detail: message },
      { status },
    );
  }
}
