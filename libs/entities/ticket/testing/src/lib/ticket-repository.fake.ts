import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { TicketRepository } from '@marketplace/entities/ticket/data-access';
import {
  Ticket,
  TicketDraft,
  canTicketBecome,
  selectTickets,
} from '@marketplace/entities/ticket/model';
import { ticketMother } from './ticket.mother';

/**
 * Keeps tickets in memory and really lists, finds and changes them.
 * Tell it what there is with `setTickets()`.
 */
@Service({ autoProvided: false })
export class TicketRepositoryFake
  implements Pick<TicketRepository, keyof TicketRepository>
{
  private items: readonly Ticket[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setTickets(items: readonly Ticket[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getTickets(): readonly Ticket[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Ticket>> {
    this.check();
    return selectTickets(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Ticket[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Ticket> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no ticket ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: TicketDraft): Promise<Ticket> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = ticketMother.build({ status: 'reserved', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(id: string, changes: Partial<TicketDraft>): Promise<Ticket> {
    const before = await this.get(id);
    if (changes.status && !canTicketBecome(before, changes.status)) {
      throw new ApiError(
        409,
        `${before.status} can't become ${changes.status}`,
      );
    }
    const after = { ...before, ...changes };
    this.items = this.items.map((one) => (one.id === id ? after : one));
    return after;
  }

  async remove(id: string): Promise<void> {
    await this.get(id);
    this.items = this.items.filter((one) => one.id !== id);
  }

  private check(): void {
    if (this.problem) throw this.problem;
  }
}

export function provideTicketRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    TicketRepositoryFake,
    { provide: TicketRepository, useExisting: TicketRepositoryFake },
  ]);
}
