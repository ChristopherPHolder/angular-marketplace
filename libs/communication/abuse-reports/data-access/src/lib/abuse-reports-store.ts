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

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<AbuseReportStatus>[] = [
  { value: 'dismissed', label: 'Dismiss', isFinal: true },
];

/** Saying that something is wrong. */
@Service()
export class AbuseReportsStore {
  private readonly abuseReportsLoader = inject(AbuseReportLoader);
  private readonly repository = inject(AbuseReportRepository);
  private readonly notifications = inject(Notifications);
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
    const created = await this.repository.create(draft);
    this.notifications.push({
      topic: 'listing.reported',
      text: 'Somebody reported {what}',
      values: { what: created.subjectText },
      tone: 'warning',
    });
    this.refresh();
    return created;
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
}
