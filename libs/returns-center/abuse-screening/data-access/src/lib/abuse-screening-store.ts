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
  AbuseReportLoader,
  AbuseReportRepository,
} from '@marketplace/entities/abuse-report/data-access';
import {
  AbuseReport,
  AbuseReportDraft,
  AbuseReportStatus,
  nextAbuseReportStatuses,
} from '@marketplace/entities/abuse-report/model';
import { UserLoader } from '@marketplace/entities/user/data-access';
import { User } from '@marketplace/entities/user/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<AbuseReportStatus>[] = [
  { value: 'investigating', label: 'Look into it' },
  { value: 'action-taken', label: 'Take it down' },
  { value: 'dismissed', label: 'Dismiss', isFinal: true },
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

/** Returns that look like a habit, not bad luck. */
@Service()
export class AbuseScreeningStore {
  private readonly abuseReportsLoader = inject(AbuseReportLoader);
  private readonly usersLoader = inject(UserLoader);
  private readonly repository = inject(AbuseReportRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Reports, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<AbuseReport> | undefined> {
    const found = this.abuseReportsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<AbuseReport | undefined> {
    return this.abuseReportsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'open' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(abuseReport: AbuseReport): readonly NextStep<AbuseReportStatus>[] {
    const next = nextAbuseReportStatuses(abuseReport);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(
    abuseReport: AbuseReport,
    status: AbuseReportStatus,
  ): Promise<AbuseReport> {
    const moved = await this.repository.change(abuseReport.id, { status });
    this.refresh();
    return moved;
  }

  async report(draft: AbuseReportDraft): Promise<AbuseReport> {
    const abuseReport = await this.repository.create(draft);
    this.refresh();
    return abuseReport;
  }

  async change(
    id: string,
    changes: Partial<AbuseReportDraft>,
  ): Promise<AbuseReport> {
    const abuseReport = await this.repository.change(id, changes);
    this.refresh();
    return abuseReport;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  users(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<User> | undefined> {
    return this.usersLoader.list(request);
  }

  user(id: () => string | undefined): ResourceRef<User | undefined> {
    return this.usersLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `review-a-flagged-return`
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
        kind: `returns-center/abuse-screening/${what}`,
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
    return `markets/${market}/settings/returns-center/abuse-screening/${page}`;
  }
}
