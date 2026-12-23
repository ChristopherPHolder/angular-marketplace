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
import { AbuseReportLoader } from '@marketplace/entities/abuse-report/data-access';
import { AbuseReport } from '@marketplace/entities/abuse-report/model';
import {
  ReviewLoader,
  ReviewRepository,
} from '@marketplace/entities/review/data-access';
import {
  Review,
  ReviewDraft,
  ReviewStatus,
  nextReviewStatuses,
} from '@marketplace/entities/review/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<ReviewStatus>[] = [
  { value: 'published', label: 'Publish' },
  { value: 'hidden', label: 'Hide' },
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

/** Reviews that may not be honest. */
@Service()
export class ReviewIntegrityStore {
  private readonly reviewsLoader = inject(ReviewLoader);
  private readonly abuseReportsLoader = inject(AbuseReportLoader);
  private readonly repository = inject(ReviewRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Reviews, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Review> | undefined> {
    const found = this.reviewsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Review | undefined> {
    return this.reviewsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'pending' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(review: Review): readonly NextStep<ReviewStatus>[] {
    const next = nextReviewStatuses(review);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(review: Review, status: ReviewStatus): Promise<Review> {
    const moved = await this.repository.change(review.id, { status });
    this.refresh();
    return moved;
  }

  async write(draft: ReviewDraft): Promise<Review> {
    const review = await this.repository.create(draft);
    this.refresh();
    return review;
  }

  async change(id: string, changes: Partial<ReviewDraft>): Promise<Review> {
    const review = await this.repository.change(id, changes);
    this.refresh();
    return review;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  abuseReports(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<AbuseReport> | undefined> {
    return this.abuseReportsLoader.list(request);
  }

  abuseReport(
    id: () => string | undefined,
  ): ResourceRef<AbuseReport | undefined> {
    return this.abuseReportsLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `remove-a-review`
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
        kind: `trust-safety/review-integrity/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
