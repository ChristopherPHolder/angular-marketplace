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
  SeasonLoader,
  SeasonRepository,
} from '@marketplace/entities/season/data-access';
import { Season, SeasonDraft } from '@marketplace/entities/season/model';
import { TicketLoader } from '@marketplace/entities/ticket/data-access';
import { Ticket } from '@marketplace/entities/ticket/model';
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

/** One ticket for many evenings. */
@Service()
export class SeasonsStore {
  private readonly seasonsLoader = inject(SeasonLoader);
  private readonly ticketsLoader = inject(TicketLoader);
  private readonly repository = inject(SeasonRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly events = inject(EventsStore);
  private readonly version = signal(0);

  /** Season tickets, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Season> | undefined> {
    const found = this.seasonsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Season | undefined> {
    return this.seasonsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'draft' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  async add(draft: SeasonDraft): Promise<Season> {
    const season = await this.repository.create(draft);
    this.refresh();
    return season;
  }

  async change(id: string, changes: Partial<SeasonDraft>): Promise<Season> {
    const season = await this.repository.change(id, changes);
    this.refresh();
    return season;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again, also where this one leaves traces. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  tickets(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Ticket> | undefined> {
    return this.ticketsLoader.list(request);
  }

  ticket(id: () => string | undefined): ResourceRef<Ticket | undefined> {
    return this.ticketsLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `set-up-a-season-ticket`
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
        kind: `venues/seasons/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
