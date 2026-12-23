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
import { PaymentLoader } from '@marketplace/entities/payment/data-access';
import { Payment } from '@marketplace/entities/payment/model';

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

/** Payments that look wrong. */
@Service()
export class FraudPaymentsStore {
  private readonly abuseReportsLoader = inject(AbuseReportLoader);
  private readonly paymentsLoader = inject(PaymentLoader);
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

  payments(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Payment> | undefined> {
    return this.paymentsLoader.list(request);
  }

  payment(id: () => string | undefined): ResourceRef<Payment | undefined> {
    return this.paymentsLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `review-a-payment`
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
        kind: `treasury/fraud-payments/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
