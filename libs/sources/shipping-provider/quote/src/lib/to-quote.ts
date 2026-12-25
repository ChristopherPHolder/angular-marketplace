import { ourWord } from '@marketplace/core/sources/util';
import {
  Rate,
  RateInput,
  fromOwnId,
  fromDecimal,
  toDecimal,
} from '@marketplace/sources/shipping-provider/connection';
import type { Quote, QuoteDraft } from '@marketplace/entities/quote/model';

/** What they call it. */
const STATUS_WORDS: Readonly<Record<Quote['status'], string>> = {
  requested: 'Requested',
  offered: 'Offered',
  accepted: 'Accepted',
  declined: 'Declined',
  expired: 'Expired',
};
const KIND_WORDS: Readonly<Record<Quote['kind'], string>> = {
  loan: 'Loan',
  insurance: 'Insurance',
  transport: 'Transport',
  inspection: 'Inspection',
  valuation: 'Valuation',
  paperwork: 'Paperwork',
};

/** What a transport would cost. As a quote of ours. */
export function toQuote(rate: Rate): Quote {
  return {
    id: fromOwnId(rate.id),
    status: ourWord(STATUS_WORDS, rate.Status, 'requested'),
    title: rate.ServiceName,
    provider: rate.CarrierName,
    kind: ourWord(KIND_WORDS, rate.ServiceType, 'loan'),
    customerId: rate.CustomerRef,
    customerName: rate.CustomerText,
    listingId: rate.GoodsRef ?? undefined,
    listingName: rate.GoodsText ?? undefined,
    total: fromDecimal(rate.Price),
    monthly:
      rate.MonthlyPrice === null ? undefined : fromDecimal(rate.MonthlyPrice),
    interest: rate.InterestRate ?? undefined,
    months: rate.TermMonths ?? undefined,
    includes: rate.Extras,
    conditions: rate.Terms ?? undefined,
    createdAt: rate.CalculatedAt,
    validUntil: rate.ExpiresAt,
  };
}

export function fromQuote(quote: QuoteDraft): RateInput {
  return {
    Status: STATUS_WORDS[quote.status ?? 'requested'],
    ServiceName: quote.title,
    CarrierName: quote.provider,
    ServiceType: KIND_WORDS[quote.kind],
    CustomerRef: quote.customerId,
    GoodsRef: quote.listingId ?? null,
    Price: toDecimal(quote.total),
    MonthlyPrice: quote.monthly === undefined ? null : toDecimal(quote.monthly),
    InterestRate: quote.interest ?? null,
    TermMonths: quote.months ?? null,
    Extras: quote.includes,
    Terms: quote.conditions ?? null,
    ExpiresAt: quote.validUntil,
  };
}
