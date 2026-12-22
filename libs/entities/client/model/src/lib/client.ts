import type { Money } from '@marketplace/toolkit/money';
import type { Picture } from '@marketplace/core/media/util';
import type { ClientPackage, ClientStatus } from './client-options';

/** One client, whichever source it comes from. */
export interface Client {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: ClientStatus;
  readonly name: string;
  readonly logo?: Picture;
  readonly contactName: string;
  readonly contactEmail: string;
  readonly country: string;
  readonly package: ClientPackage;
  readonly monthlyFee: Money;
  readonly markets: number;
  /** From 0 to 100. */
  readonly usage: number;
  readonly signedAt: string;
  readonly renewsAt: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type ClientDraft = Omit<
  Client,
  'id' | 'markets' | 'usage' | 'signedAt' | 'status'
> & {
  /** Without it, a new one starts as `trial`. */
  readonly status?: ClientStatus;
};
