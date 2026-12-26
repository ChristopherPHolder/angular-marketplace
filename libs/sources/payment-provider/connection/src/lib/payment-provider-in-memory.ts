import {
  Asked,
  DEMO_KEY,
  Row,
  StandIn,
} from '@marketplace/sources/made-up/stand-in';
import { firstCharges, newCharge } from './charges';
import { firstTransfers, newTransfer } from './transfers';
import { firstInvoices, newProviderInvoice } from './invoices';
import { firstDisputes, newDispute } from './disputes';

/**
 * Stands in for the payment provider as long as a client has none: answers the same requests
 * in the same way, from memory.
 */
export class PaymentProviderInMemory extends StandIn {
  protected readonly provider = 'payment-provider';
  protected readonly start = '/v1/';
  protected readonly kinds = {
    charges: {
      prefix: 'ch_',
      first: firstCharges,
      fresh: newCharge,
    },
    transfers: {
      prefix: 'tr_',
      first: firstTransfers,
      fresh: newTransfer,
    },
    invoices: {
      prefix: 'in_',
      first: firstInvoices,
      fresh: newProviderInvoice,
    },
    disputes: {
      prefix: 'dp_',
      first: firstDisputes,
      fresh: newDispute,
    },
  };

  protected isKnown({ request }: Asked) {
    return (
      request.headers.get('Authorization') === `Basic ${btoa(`${DEMO_KEY}:`)}`
    );
  }

  protected override page(rows: readonly Row[], url: URL): Response {
    const after = url.searchParams.get('starting_after');
    const start = after ? rows.findIndex(({ id }) => id === after) + 1 : 0;
    const end = start + Number(url.searchParams.get('limit') ?? 100);
    return Response.json({
      data: rows.slice(start, end),
      has_more: end < rows.length,
    });
  }

  protected refuse(status: number, message: string): Response {
    return Response.json(
      { error: { type: 'invalid_request', message } },
      { status },
    );
  }
}
