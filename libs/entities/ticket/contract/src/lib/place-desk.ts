import type {
  AdmissionResult,
  Ticket,
  TicketChannel,
  TicketPaidWith,
} from '@marketplace/entities/ticket/model';

export interface HoldRequest {
  readonly eventId: string;
  /** Seats, such as `A/8/14`, and an area to stand in once for each person: `['S', 'S']`. */
  readonly places: readonly string[];
  /** Those of the places that cost less, for people who show why. Written like the places. */
  readonly reduced?: readonly string[];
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
  /** Where somebody took the money, and how. Only when it was bought from a person. */
  readonly desk?: string;
  readonly paidWith?: TicketPaidWith;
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

/** One look at a ticket at the door. */
export interface Scan {
  /** Made where it was read, so the same one sent twice counts once. */
  readonly id: string;
  /** What is in the picture on the ticket, or what somebody typed. */
  readonly code: string;
  /** When it was read, which can be long before it arrives. */
  readonly at: string;
  readonly gate?: string;
  /** Goes out for a moment and wants to come back. */
  readonly leaves?: boolean;
}

export interface Admission {
  readonly scanId: string;
  readonly result: AdmissionResult;
  readonly ticket?: Ticket;
}

/** Lets people in, each ticket once. It looks and writes in one step, like the `PlaceDesk`. */
export interface DoorDesk {
  admit(eventId: string, scan: Scan): Promise<Admission>;
}
