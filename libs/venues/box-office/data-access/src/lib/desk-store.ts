import { ResourceRef, Service, inject, resource, signal } from '@angular/core';
import { ApiError, reloadOn, wholeList } from '@marketplace/core/api/util';
import { injectRemembered } from '@marketplace/core/storage/util';
import {
  PlaceHolds,
  TicketRepository,
} from '@marketplace/entities/ticket/data-access';
import type {
  Ticket,
  TicketPaidWith,
} from '@marketplace/entities/ticket/model';

/** More than one house sells at its desks in a day. */
const EVERY_SALE = 2000;

export interface Wish {
  readonly eventId: string;
  /** Seats, and an area once for each person. */
  readonly places: readonly string[];
  readonly reduced: readonly string[];
}

/** Places that wait for the money. */
export interface Counter {
  readonly holdCode: string;
  readonly tickets: readonly Ticket[];
  readonly until: string;
}

/** Sells tickets to people who stand in front of the desk, and knows what was sold there. */
@Service()
export class DeskStore {
  private readonly holds = inject(PlaceHolds);
  private readonly repository = inject(TicketRepository);
  /** Grows with every sale, so lists that are open load again. */
  private readonly version = signal(0);

  /** What this desk is called. Each device stands at a desk of its own, so it remembers. */
  readonly desk = injectRemembered('venues.desk', (stored) =>
    typeof stored === 'string' ? stored : '',
  );

  soldOn(day: () => string): ResourceRef<readonly Ticket[] | undefined> {
    return reloadOn(
      resource({
        params: day,
        loader: ({ params: day }) =>
          wholeList(
            (page) =>
              this.repository.list({
                ...page,
                filters: { channel: 'door', bookedAt: `${day}..${day}` },
                sort: '-bookedAt',
              }),
            EVERY_SALE,
          ),
      }),
      this.version,
    );
  }

  /** All of the places or none. What somebody else was faster with comes back as `gone`. */
  async keep(
    wish: Wish,
  ): Promise<Counter | { readonly gone: readonly string[] }> {
    const { holdCode, tickets, gone, until } = await this.holds.hold(wish);
    return holdCode && until ? { holdCode, tickets, until } : { gone };
  }

  letGo({ holdCode }: Counter): Promise<void> {
    return this.holds.release(holdCode);
  }

  async sell(
    { holdCode }: Counter,
    paidWith: TicketPaidWith | undefined,
  ): Promise<readonly Ticket[]> {
    const tickets = await this.holds.confirm(holdCode, {
      channel: 'door',
      desk: this.desk().trim() || undefined,
      paidWith,
    });
    this.changed();
    return tickets;
  }

  /** The place is free again. The money has to go back by hand. */
  async takeBack({ id }: Pick<Ticket, 'id'>): Promise<void> {
    const { status } = await this.repository.get(id);
    if (status !== 'valid' && status !== 'offered')
      throw new ApiError(409, 'This ticket was used or given back already');
    await this.repository.change(id, { status: 'cancelled' });
    this.changed();
  }

  private changed(): void {
    this.version.update((version) => version + 1);
  }
}
