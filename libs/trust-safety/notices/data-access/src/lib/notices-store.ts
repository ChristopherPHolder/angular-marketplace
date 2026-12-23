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
  AbuseReportLoader,
  AbuseReportRepository,
} from '@marketplace/entities/abuse-report/data-access';
import {
  AbuseReport,
  AbuseReportDraft,
  AbuseReportStatus,
  nextAbuseReportStatuses,
} from '@marketplace/entities/abuse-report/model';
import { DocumentLoader } from '@marketplace/entities/document/data-access';
import { Document } from '@marketplace/entities/document/model';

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

/** Formal notices that content breaks the law. */
@Service()
export class NoticesStore {
  private readonly abuseReportsLoader = inject(AbuseReportLoader);
  private readonly documentsLoader = inject(DocumentLoader);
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

  documents(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Document> | undefined> {
    return this.documentsLoader.list(request);
  }

  document(id: () => string | undefined): ResourceRef<Document | undefined> {
    return this.documentsLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `submit-a-legal-notice`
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
        kind: `trust-safety/notices/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
