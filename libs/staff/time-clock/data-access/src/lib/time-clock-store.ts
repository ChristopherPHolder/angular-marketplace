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
  TimeEntryLoader,
  TimeEntryRepository,
} from '@marketplace/entities/time-entry/data-access';
import {
  TimeEntry,
  TimeEntryDraft,
  TimeEntryStatus,
  nextTimeEntryStatuses,
} from '@marketplace/entities/time-entry/model';
import { ShiftsStore } from '@marketplace/staff/shifts/data-access';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<TimeEntryStatus>[] = [
  { value: 'approved', label: 'Approve' },
  { value: 'rejected', label: 'Reject', isFinal: true },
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

/** The hours somebody worked. */
@Service()
export class TimeClockStore {
  private readonly timeEntriesLoader = inject(TimeEntryLoader);
  private readonly repository = inject(TimeEntryRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly shiftsStore = inject(ShiftsStore);
  private readonly version = signal(0);

  /** Time entries, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<TimeEntry> | undefined> {
    const found = this.timeEntriesLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<TimeEntry | undefined> {
    return this.timeEntriesLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'running' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(timeEntry: TimeEntry): readonly NextStep<TimeEntryStatus>[] {
    const next = nextTimeEntryStatuses(timeEntry);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(
    timeEntry: TimeEntry,
    status: TimeEntryStatus,
  ): Promise<TimeEntry> {
    const moved = await this.repository.change(timeEntry.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: TimeEntryDraft): Promise<TimeEntry> {
    const timeEntry = await this.repository.create(draft);
    this.refresh();
    return timeEntry;
  }

  async change(
    id: string,
    changes: Partial<TimeEntryDraft>,
  ): Promise<TimeEntry> {
    const timeEntry = await this.repository.change(id, changes);
    this.refresh();
    return timeEntry;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again, also where this one leaves traces. */
  refresh(): void {
    this.version.update((version) => version + 1);
    this.shiftsStore.refresh();
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `correct-my-hours`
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
        kind: `staff/time-clock/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
