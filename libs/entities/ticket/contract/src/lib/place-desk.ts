import type { Ticket, TicketChannel } from '@marketplace/entities/ticket/model';

export interface HoldRequest {
  readonly eventId: string;
  /** Seats, such as `A/8/14`, and an area to stand in once for each person: `['S', 'S']`. */
  readonly places: readonly string[];
  /** Keeps what is left when some are gone. Without it, people get all of them or none. */
  readonly keepRest?: boolean;
  readonly buyerId?: string;
  /** How long they are kept. */
  readonly minutes?: number;
}

export interface HoldAnswer {
  /** Whoever knows it can pay for these places or let them go. Missing when nothing was held. */
  readonly holdCode?: string;
  readonly tickets: readonly Ticket[];
  /** Asked for, but somebody was faster. */
  readonly gone: readonly string[];
  readonly until?: string;
}

/** What is known once they have paid. */
export interface HoldDetails {
  readonly buyerId?: string;
  /** In the order of the tickets. */
  readonly holderNames?: readonly string[];
  readonly channel?: TicketChannel;
}

/**
 * Sells places, each of them once. Whoever implements this looks and writes in one step,
 * so two people who press the button at the same moment never both get the same seat.
 */
export interface PlaceDesk {
  hold(request: HoldRequest): Promise<HoldAnswer>;
  /** Fine to call twice, and for a hold that has ended. */
  release(holdCode: string): Promise<void>;
  /** The places are theirs now. Rejects with 409 when they took too long. */
  confirm(holdCode: string, details?: HoldDetails): Promise<readonly Ticket[]>;
}
