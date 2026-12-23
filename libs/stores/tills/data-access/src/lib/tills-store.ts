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
import { NextStep } from '@marketplace/core/processes/util';
import {
  TillLoader,
  TillRepository,
} from '@marketplace/entities/till/data-access';
import {
  Till,
  TillDraft,
  TillStatus,
  nextTillStatuses,
} from '@marketplace/entities/till/model';
import { DirectoryStore } from '@marketplace/stores/directory/data-access';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<TillStatus>[] = [
  { value: 'open', label: 'Open again' },
  { value: 'closed', label: 'Close', isFinal: true },
];

/** What became of a form somebody sent. */
export interface SentForm {
  readonly id: string;
  readonly kind: string;
  readonly about?: string;
  readonly answers: Readonly<Record<string, unknown>>;
  readonly status: string;
  readonly sentAt: string;
}

/** The cash drawers. */
@Service()
export class TillsStore {
  private readonly tillsLoader = inject(TillLoader);
  private readonly repository = inject(TillRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly directory = inject(DirectoryStore);
  private readonly version = signal(0);

  /** Tills, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Till> | undefined> {
    const found = this.tillsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Till | undefined> {
    return this.tillsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'closed' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(till: Till): readonly NextStep<TillStatus>[] {
    const next = nextTillStatuses(till);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(till: Till, status: TillStatus): Promise<Till> {
    const moved = await this.repository.change(till.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: TillDraft): Promise<Till> {
    const till = await this.repository.create(draft);
    this.refresh();
    return till;
  }

  async change(id: string, changes: Partial<TillDraft>): Promise<Till> {
    const till = await this.repository.change(id, changes);
    this.refresh();
    return till;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again, also where this one leaves traces. */
  refresh(): void {
    this.version.update((version) => version + 1);
    this.directory.refresh();
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `close-the-till`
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
        kind: `stores/tills/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
