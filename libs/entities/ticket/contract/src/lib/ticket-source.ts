import type { DataSource } from '@marketplace/core/api/util';
import type { Ticket, TicketDraft } from '@marketplace/entities/ticket/model';

/**
 * Whoever keeps tickets: a source on our server, or the repository in
 * the browser that asks it. Rejects with an `ApiError`: 404 for one that
 * doesn't exist, 405 for what it can't do, 409 for a change that isn't allowed now.
 */
export interface TicketSource extends DataSource<Ticket, TicketDraft> {
  /**
   * What this system can't do, so the button isn't shown. Without it, everything works.
   * Only sources say so: they know the ticket the way their system does.
   */
  readonly cannot?: readonly ('create' | 'change' | 'remove')[];
}
