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
  RepairLoader,
  RepairRepository,
} from '@marketplace/entities/repair/data-access';
import {
  Repair,
  RepairDraft,
  RepairStatus,
  nextRepairStatuses,
} from '@marketplace/entities/repair/model';
import { JobsStore } from '@marketplace/repairs/jobs/data-access';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<RepairStatus>[] = [
  { value: 'ready', label: 'Ready for pickup' },
  { value: 'working', label: 'Start work' },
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

/** The last look before it goes back. */
@Service()
export class FinalChecksStore {
  private readonly repairsLoader = inject(RepairLoader);
  private readonly repository = inject(RepairRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly jobs = inject(JobsStore);
  private readonly version = signal(0);

  /** Repairs, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Repair> | undefined> {
    const found = this.repairsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Repair | undefined> {
    return this.repairsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'received' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(repair: Repair): readonly NextStep<RepairStatus>[] {
    const next = nextRepairStatuses(repair);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(repair: Repair, status: RepairStatus): Promise<Repair> {
    const moved = await this.repository.change(repair.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: RepairDraft): Promise<Repair> {
    const repair = await this.repository.create(draft);
    this.refresh();
    return repair;
  }

  async change(id: string, changes: Partial<RepairDraft>): Promise<Repair> {
    const repair = await this.repository.change(id, changes);
    this.refresh();
    return repair;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again, also where this one leaves traces. */
  refresh(): void {
    this.version.update((version) => version + 1);
    this.jobs.refresh();
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `final-check`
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
        kind: `repairs/final-checks/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
