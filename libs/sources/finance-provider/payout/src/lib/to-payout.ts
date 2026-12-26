import { ourWord } from '@marketplace/core/sources/util';
import {
  Advance,
  fromOwnId,
  fromDecimal,
  fromDay,
} from '@marketplace/sources/finance-provider/connection';
import type { Payout } from '@marketplace/entities/payout/model';

/** What they call it. */
const STATUS_WORDS: Readonly<Record<Payout['status'], string>> = {
  scheduled: 'PLANNED',
  held: 'IN_REVIEW',
  sent: 'DISBURSED',
  paid: 'SETTLED',
  failed: 'FAILED',
  cancelled: 'WITHDRAWN',
};
const SPEED_WORDS: Readonly<Record<Payout['speed'], string>> = {
  standard: 'STANDARD',
  instant: 'INSTANT',
};

/** Earnings a seller got before the buyers paid. As a payout of ours. */
export function toPayout(advance: Advance): Payout {
  return {
    id: fromOwnId(advance.id),
    status: ourWord(STATUS_WORDS, advance.status, 'scheduled'),
    reference: advance.reference,
    sellerId: advance.merchantRef,
    sellerName: advance.merchantName,
    gross: fromDecimal(advance.requested),
    fees: fromDecimal(advance.discount),
    amount: fromDecimal(advance.disbursed),
    orders: advance.receivables,
    accountText: advance.account,
    speed: ourWord(SPEED_WORDS, advance.schedule, 'standard'),
    from: fromDay(advance.periodStart),
    to: fromDay(advance.periodEnd),
    createdAt: fromDay(advance.createdOn),
    arrivesAt:
      advance.valueDate === null ? undefined : fromDay(advance.valueDate),
  };
}
