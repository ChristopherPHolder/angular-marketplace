import {
  Asked,
  DEMO_KEY,
  Row,
  StandIn,
} from '@marketplace/sources/made-up/stand-in';
import { firstConsignments, newConsignment } from './consignments';
import { firstRates, newRate } from './rates';

/**
 * Stands in for the shipping provider as long as a client has none: answers the same requests
 * in the same way, from memory.
 */
export class ShippingProviderInMemory extends StandIn {
  protected readonly provider = 'shipping-provider';
  protected readonly start = '/rest/2/';
  protected readonly kinds = {
    consignments: {
      prefix: 'C',
      first: firstConsignments,
      fresh: newConsignment,
    },
    rates: {
      prefix: 'R',
      first: firstRates,
      fresh: newRate,
    },
  };

  protected isKnown({ request }: Asked) {
    return request.headers.get('X-Api-Key') === DEMO_KEY;
  }

  protected override page(rows: readonly Row[], url: URL): Response {
    const size = Number(url.searchParams.get('per_page') ?? 25);
    const start = (Number(url.searchParams.get('page') ?? 1) - 1) * size;
    return Response.json(rows.slice(start, start + size), {
      headers: { 'X-Total-Pages': String(Math.ceil(rows.length / size)) },
    });
  }

  protected refuse(status: number, message: string): Response {
    return Response.json({ Code: `E${status}`, Detail: message }, { status });
  }
}
