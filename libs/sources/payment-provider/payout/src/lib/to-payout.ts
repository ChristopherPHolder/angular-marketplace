import { ourWord } from '@marketplace/core/sources/util';
import {
  Transfer,
  TransferInput,
  fromOwnId,
  fromMinor,
  toMinor,
  fromSeconds,
  toSeconds,
} from '@marketplace/sources/payment-provider/connection';
import type { Payout, PayoutDraft } from '@marketplace/entities/payout/model';

/** What they call it. */
const STATUS_WORDS: Readonly<Record<Payout['status'], string>> = {
  scheduled: 'pending',
  held: 'on_hold',
  sent: 'in_transit',
  paid: 'paid',
  failed: 'failed',
  cancelled: 'canceled',
};
const SPEED_WORDS: Readonly<Record<Payout['speed'], string>> = {
  standard: 'standard',
  instant: 'instant',
};

/** What a seller earned, on its way to them. As a payout of ours. */
export function toPayout(transfer: Transfer): Payout {
  return {
    id: fromOwnId(transfer.id),
    status: ourWord(STATUS_WORDS, transfer.status, 'scheduled'),
    reference: transfer.reference,
    sellerId: transfer.destination,
    sellerName: transfer.destination_name,
    gross: fromMinor(transfer.amount_gross),
    fees: fromMinor(transfer.application_fee),
    amount: fromMinor(transfer.amount_net),
    orders: transfer.charges_count,
    accountText: transfer.bank_account,
    speed: ourWord(SPEED_WORDS, transfer.method, 'standard'),
    from: fromSeconds(transfer.period_start),
    to: fromSeconds(transfer.period_end),
    createdAt: fromSeconds(transfer.created),
    arrivesAt:
      transfer.arrival_date === null
        ? undefined
        : fromSeconds(transfer.arrival_date),
  };
}

export function fromPayout(payout: PayoutDraft): TransferInput {
  return {
    status: STATUS_WORDS[payout.status ?? 'scheduled'],
    destination: payout.sellerId,
    amount_gross: toMinor(payout.gross),
    bank_account: payout.accountText,
    method: SPEED_WORDS[payout.speed],
    period_start: toSeconds(payout.from),
    period_end: toSeconds(payout.to),
    arrival_date:
      payout.arrivesAt === undefined ? null : toSeconds(payout.arrivesAt),
  };
}
