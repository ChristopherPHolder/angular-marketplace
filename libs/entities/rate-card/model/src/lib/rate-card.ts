import type { Money } from '@marketplace/toolkit/money';
import type { RateCardStatus, RateCardZone } from './rate-card-options';

/** One rate card, whichever source it comes from. */
export interface RateCard {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: RateCardStatus;
  readonly name: string;
  readonly carrierId: string;
  readonly carrierName: string;
  readonly service: string;
  readonly zone: RateCardZone;
  readonly base: Money;
  readonly perKilo: Money;
  /** In days. */
  readonly leadDays: number;
  readonly validFrom: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type RateCardDraft = Omit<RateCard, 'id' | 'carrierName' | 'status'> & {
  /** Without it, a new one starts as `draft`. */
  readonly status?: RateCardStatus;
};
