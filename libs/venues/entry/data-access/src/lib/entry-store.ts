import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import { ListRequest, Page, reloadOn } from '@marketplace/core/api/util';
import { Notifications } from '@marketplace/core/notifications/util';
import {
  TicketLoader,
  TicketRepository,
} from '@marketplace/entities/ticket/data-access';
import { Ticket, TicketDraft } from '@marketplace/entities/ticket/model';
import { EventsStore } from '@marketplace/venues/events/data-access';

/** Letting people in, each ticket once. */
@Service()
export class EntryStore {
  private readonly ticketsLoader = inject(TicketLoader);
  private readonly repository = inject(TicketRepository);
  private readonly notifications = inject(Notifications);
  private readonly events = inject(EventsStore);
  private readonly version = signal(0);

  /** Tickets, a page at a time. Loads again when something changed here, or when others say so, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Ticket> | undefined> {
    const found = this.ticketsLoader.list(request);
    return reloadOn(found, () => {
      this.version();
      this.notifications.about('order.placed')();
    });
  }

  one(id: () => string | undefined): ResourceRef<Ticket | undefined> {
    return this.ticketsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'reserved' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  async add(draft: TicketDraft): Promise<Ticket> {
    const ticket = await this.repository.create(draft);
    this.refresh();
    return ticket;
  }

  async change(id: string, changes: Partial<TicketDraft>): Promise<Ticket> {
    const ticket = await this.repository.change(id, changes);
    this.refresh();
    return ticket;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again, also where this one leaves traces. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }
}
