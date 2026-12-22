import type { Ticket, TicketInput } from './tickets';
import type { Thread, ThreadInput } from './threads';

/** What can be asked for, by its name in their addresses. */
export interface SupportToolRecords {
  readonly tickets: Ticket;
  readonly threads: Thread;
}
export type SupportToolResource = keyof SupportToolRecords;

/** What can be made and changed. */
export interface SupportToolInputs {
  readonly tickets: TicketInput;
  readonly threads: ThreadInput;
}
