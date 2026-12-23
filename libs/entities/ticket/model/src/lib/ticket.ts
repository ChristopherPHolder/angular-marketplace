import type { Money } from '@marketplace/toolkit/money';
import type {
  TicketChannel,
  TicketPaidWith,
  TicketStatus,
} from './ticket-options';

/** One ticket, whichever source it comes from. */
export interface Ticket {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: TicketStatus;
  readonly number: string;
  readonly code?: string;
  readonly eventId: string;
  readonly eventName: string;
  readonly placeId: string;
  readonly placeName: string;
  readonly zoneName: string;
  readonly buyerId?: string;
  readonly buyerName?: string;
  readonly holderName?: string;
  readonly channel: TicketChannel;
  readonly seasonId?: string;
  readonly seasonName?: string;
  readonly price: Money;
  readonly bookedAt: string;
  readonly reservedUntil?: string;
  readonly holdCode?: string;
  readonly enteredAt?: string;
  readonly gate?: string;
  readonly askingPrice?: Money;
  readonly needsProof: boolean;
  readonly desk?: string;
  readonly paidWith?: TicketPaidWith;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type TicketDraft = Omit<
  Ticket,
  | 'id'
  | 'number'
  | 'code'
  | 'eventName'
  | 'placeName'
  | 'zoneName'
  | 'buyerName'
  | 'seasonName'
  | 'price'
  | 'bookedAt'
  | 'reservedUntil'
  | 'holdCode'
  | 'enteredAt'
  | 'gate'
  | 'desk'
  | 'paidWith'
  | 'status'
> & {
  /** Without it, a new one starts as `reserved`. */
  readonly status?: TicketStatus;
};
