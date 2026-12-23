import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  resource,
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
  CaseLoader,
  CaseRepository,
} from '@marketplace/entities/case/data-access';
import {
  Case,
  CaseDraft,
  CaseStatus,
  nextCaseStatuses,
} from '@marketplace/entities/case/model';
import { SyncRunLoader } from '@marketplace/entities/sync-run/data-access';
import { SyncRun } from '@marketplace/entities/sync-run/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<CaseStatus>[] = [
  { value: 'open', label: 'Open again' },
  { value: 'solved', label: 'Mark as solved' },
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

/** Messages that didn't get through. */
@Service()
export class ErrorQueueStore {
  private readonly casesLoader = inject(CaseLoader);
  private readonly syncRunsLoader = inject(SyncRunLoader);
  private readonly repository = inject(CaseRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Cases, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Case> | undefined> {
    const found = this.casesLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Case | undefined> {
    return this.casesLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'new' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(supportCase: Case): readonly NextStep<CaseStatus>[] {
    const next = nextCaseStatuses(supportCase);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(supportCase: Case, status: CaseStatus): Promise<Case> {
    const moved = await this.repository.change(supportCase.id, { status });
    this.refresh();
    return moved;
  }

  async open(draft: CaseDraft): Promise<Case> {
    const supportCase = await this.repository.create(draft);
    this.refresh();
    return supportCase;
  }

  async change(id: string, changes: Partial<CaseDraft>): Promise<Case> {
    const supportCase = await this.repository.change(id, changes);
    this.refresh();
    return supportCase;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  syncRuns(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<SyncRun> | undefined> {
    return this.syncRunsLoader.list(request);
  }

  syncRun(id: () => string | undefined): ResourceRef<SyncRun | undefined> {
    return this.syncRunsLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `repair-a-message`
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
        kind: `integrations/error-queue/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }

  /** What was kept for a page. An empty object when nobody changed anything. */
  settings(
    page: string,
  ): ResourceRef<Readonly<Record<string, unknown>> | undefined> {
    const path = this.settingsPath(page);
    return resource({
      id: path,
      loader: () => this.api.get<Readonly<Record<string, unknown>>>(path),
    });
  }

  async keep(
    page: string,
    values: Readonly<Record<string, unknown>>,
  ): Promise<void> {
    await this.api.put(this.settingsPath(page), values);
  }

  private settingsPath(page: string): string {
    const { market } = this.market.configuration();
    return `markets/${market}/settings/integrations/error-queue/${page}`;
  }
}
