import {
  Asked,
  DEMO_KEY,
  Row,
  StandIn,
} from '@marketplace/sources/made-up/stand-in';
import { firstAds } from './ads';
import { firstShops } from './shops';
import { firstDepartments } from './departments';
import { firstBids, newPartnerBid } from './bids';
import { firstChats, newPartnerChat } from './chats';

const HOUR = 3_600_000;

/**
 * Stands in for the partner marketplace as long as a client has none: answers the same requests
 * in the same way, from memory.
 */
export class PartnerMarketplaceInMemory extends StandIn {
  protected readonly provider = 'partner-marketplace';
  protected readonly start = '/v2/';
  protected override readonly hasOwnGoods = true;
  protected readonly kinds = {
    ads: { prefix: 'a', first: firstAds },
    shops: { prefix: 's', first: firstShops },
    departments: { prefix: 'd', first: firstDepartments },
    bids: {
      prefix: 'b',
      first: firstBids,
      fresh: newPartnerBid,
    },
    chats: {
      prefix: 'c',
      first: firstChats,
      fresh: newPartnerChat,
    },
  };
  /** Until when each of them is good. */
  private readonly tokens = new Map<string, number>();

  protected isKnown({ request }: Asked) {
    return (
      (this.tokens.get(
        request.headers.get('Authorization')?.replace('Bearer ', '') ?? '',
      ) ?? 0) > this.now().getTime()
    );
  }

  protected override page(rows: readonly Row[], url: URL): Response {
    const start = Number(url.searchParams.get('offset') ?? 0);
    const size = Number(url.searchParams.get('limit') ?? 60);
    return Response.json({
      results: rows.slice(start, start + size),
      total: rows.length,
    });
  }

  protected refuse(status: number, message: string): Response {
    return Response.json(
      { error: 'refused', errorDescription: message },
      { status },
    );
  }

  protected override async answer(asked: Asked): Promise<Response> {
    if (asked.market !== 'token') return super.answer(asked);
    const { clientSecret } = (await asked.request.json()) as {
      clientSecret: string;
    };
    if (clientSecret !== DEMO_KEY)
      return this.refuse(401, 'This secret is not known');
    const accessToken = `token-${this.tokens.size + 1}`;
    this.tokens.set(accessToken, this.now().getTime() + HOUR);
    return Response.json({ accessToken });
  }
}
