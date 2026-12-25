import { ourWord } from '@marketplace/core/sources/util';
import {
  Discount,
  DiscountInput,
  fromOwnId,
  fromCents,
  toCents,
} from '@marketplace/sources/commerce-platform/connection';
import type {
  Promotion,
  PromotionDraft,
} from '@marketplace/entities/promotion/model';

/** What they call it. */
const STATUS_WORDS: Readonly<Record<Promotion['status'], string>> = {
  draft: 'DRAFT',
  planned: 'PLANNED',
  active: 'ACTIVE',
  paused: 'PAUSED',
  ended: 'ENDED',
};
const KIND_WORDS: Readonly<Record<Promotion['kind'], string>> = {
  percentage: 'PERCENTAGE',
  amount: 'AMOUNT',
  'free-delivery': 'FREE_DELIVERY',
  bundle: 'BUNDLE',
  reward: 'REWARD',
};

/** Something off, with or without a code. As a promotion of ours. */
export function toPromotion(discount: Discount): Promotion {
  return {
    id: fromOwnId(discount.id),
    status: ourWord(STATUS_WORDS, discount.status, 'draft'),
    name: discount.title,
    sellerId: discount.vendor_id ?? undefined,
    sellerName: discount.vendor_name ?? undefined,
    code: discount.code ?? undefined,
    kind: ourWord(KIND_WORDS, discount.type, 'percentage'),
    percentage: discount.percent_off ?? undefined,
    amount:
      discount.amount_off === null ? undefined : fromCents(discount.amount_off),
    minimum:
      discount.minimum_purchase === null
        ? undefined
        : fromCents(discount.minimum_purchase),
    terms: discount.terms ?? undefined,
    used: discount.usage_count,
    limit: discount.usage_limit ?? undefined,
    startsAt: discount.starts_at,
    endsAt: discount.ends_at,
  };
}

export function fromPromotion(promotion: PromotionDraft): DiscountInput {
  return {
    status: STATUS_WORDS[promotion.status ?? 'draft'],
    title: promotion.name,
    vendor_id: promotion.sellerId ?? null,
    code: promotion.code ?? null,
    type: KIND_WORDS[promotion.kind],
    percent_off: promotion.percentage ?? null,
    amount_off:
      promotion.amount === undefined ? null : toCents(promotion.amount),
    minimum_purchase:
      promotion.minimum === undefined ? null : toCents(promotion.minimum),
    terms: promotion.terms ?? null,
    usage_limit: promotion.limit ?? null,
    starts_at: promotion.startsAt,
    ends_at: promotion.endsAt,
  };
}
