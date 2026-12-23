import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import {
  ApiClient,
  ListRequest,
  Page,
  reloadOn,
} from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import {
  TicketLoader,
  TicketRepository,
} from '@marketplace/entities/ticket/data-access';
import { Ticket, TicketDraft } from '@marketplace/entities/ticket/model';
import { EventsStore } from '@marketplace/venues/events/data-access';

/** What became of a form somebody sent. */
export interface SentForm {
  readonly id: string;
  readonly kind: string;
  readonly about?: string;
  readonly answers: Readonly<Record<string, unknown>>;
  readonly status: string;
  readonly sentAt: string;
}

/** Tickets from one visitor to the next, at a fair price. */
@Service()
export class ResaleStore {
  private readonly ticketsLoader = inject(TicketLoader);
  private readonly repository = inject(TicketRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly events = inject(EventsStore);
  private readonly version = signal(0);

  /** Tickets, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Ticket> | undefined> {
    const found = this.ticketsLoader.list(request);
    return reloadOn(found, this.version);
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

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `offer-my-ticket`
   * @param about the id of what it is about, if anything
   */
  async send(
    what: string,
    answers: Readonly<Record<string, unknown>>,
    about?: string,
  ): Promise<SentForm> {
    const sent = await this.api.post<SentForm>(
      `markets/${this.market.configuration().market}/requests`,
      {
        kind: `venues/resale/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
