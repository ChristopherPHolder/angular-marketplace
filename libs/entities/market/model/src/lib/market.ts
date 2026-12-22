import type { Picture } from '@marketplace/core/media/util';
import type { MarketStatus } from './market-options';

/** One market, whichever source it comes from. */
export interface Market {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: MarketStatus;
  readonly name: string;
  readonly clientId: string;
  readonly clientName: string;
  readonly address: string;
  readonly logo?: Picture;
  readonly claim?: string;
  readonly country: string;
  readonly language: string;
  readonly currency: string;
  readonly blueprint: string;
  readonly modules: readonly string[];
  readonly listings: number;
  readonly version: number;
  readonly publishedAt?: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type MarketDraft = Omit<
  Market,
  'id' | 'clientName' | 'listings' | 'version' | 'publishedAt' | 'status'
> & {
  /** Without it, a new one starts as `draft`. */
  readonly status?: MarketStatus;
};
