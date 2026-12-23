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
  PromotionLoader,
  PromotionRepository,
} from '@marketplace/entities/promotion/data-access';
import {
  Promotion,
  PromotionDraft,
  PromotionStatus,
  nextPromotionStatuses,
} from '@marketplace/entities/promotion/model';
import { SegmentLoader } from '@marketplace/entities/segment/data-access';
import { Segment } from '@marketplace/entities/segment/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<PromotionStatus>[] = [
  { value: 'planned', label: 'Plan it' },
  { value: 'active', label: 'Make active' },
  { value: 'paused', label: 'Pause' },
  { value: 'ended', label: 'End it', isFinal: true },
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

/** Offers made for one audience. */
@Service()
export class PersonalOffersStore {
  private readonly promotionsLoader = inject(PromotionLoader);
  private readonly segmentsLoader = inject(SegmentLoader);
  private readonly repository = inject(PromotionRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Promotions, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Promotion> | undefined> {
    const found = this.promotionsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Promotion | undefined> {
    return this.promotionsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'draft' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(promotion: Promotion): readonly NextStep<PromotionStatus>[] {
    const next = nextPromotionStatuses(promotion);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(
    promotion: Promotion,
    status: PromotionStatus,
  ): Promise<Promotion> {
    const moved = await this.repository.change(promotion.id, { status });
    this.refresh();
    return moved;
  }

  async plan(draft: PromotionDraft): Promise<Promotion> {
    const promotion = await this.repository.create(draft);
    this.refresh();
    return promotion;
  }

  async change(
    id: string,
    changes: Partial<PromotionDraft>,
  ): Promise<Promotion> {
    const promotion = await this.repository.change(id, changes);
    this.refresh();
    return promotion;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  segments(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Segment> | undefined> {
    return this.segmentsLoader.list(request);
  }

  segment(id: () => string | undefined): ResourceRef<Segment | undefined> {
    return this.segmentsLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `cap-offer-spend`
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
        kind: `personalization/personal-offers/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
