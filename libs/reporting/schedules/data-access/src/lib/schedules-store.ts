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
import { NotificationLoader } from '@marketplace/entities/notification/data-access';
import { Notification } from '@marketplace/entities/notification/model';
import {
  ReportLoader,
  ReportRepository,
} from '@marketplace/entities/report/data-access';
import {
  Report,
  ReportDraft,
  ReportStatus,
  nextReportStatuses,
} from '@marketplace/entities/report/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<ReportStatus>[] = [
  { value: 'published', label: 'Publish' },
  { value: 'archived', label: 'Archive' },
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

/** Reports that arrive by themselves. */
@Service()
export class SchedulesStore {
  private readonly reportsLoader = inject(ReportLoader);
  private readonly notificationsLoader = inject(NotificationLoader);
  private readonly repository = inject(ReportRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Reports, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Report> | undefined> {
    const found = this.reportsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Report | undefined> {
    return this.reportsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'draft' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(report: Report): readonly NextStep<ReportStatus>[] {
    const next = nextReportStatuses(report);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(report: Report, status: ReportStatus): Promise<Report> {
    const moved = await this.repository.change(report.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: ReportDraft): Promise<Report> {
    const report = await this.repository.create(draft);
    this.refresh();
    return report;
  }

  async change(id: string, changes: Partial<ReportDraft>): Promise<Report> {
    const report = await this.repository.change(id, changes);
    this.refresh();
    return report;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  notifications(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Notification> | undefined> {
    return this.notificationsLoader.list(request);
  }

  notification(
    id: () => string | undefined,
  ): ResourceRef<Notification | undefined> {
    return this.notificationsLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `schedule-a-report`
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
        kind: `reporting/schedules/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
