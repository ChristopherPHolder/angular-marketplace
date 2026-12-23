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
  CategoryLoader,
  CategoryRepository,
} from '@marketplace/entities/category/data-access';
import {
  Category,
  CategoryDraft,
  CategoryStatus,
  nextCategoryStatuses,
} from '@marketplace/entities/category/model';
import { SegmentLoader } from '@marketplace/entities/segment/data-access';
import { Segment } from '@marketplace/entities/segment/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<CategoryStatus>[] = [
  { value: 'hidden', label: 'Hide' },
  { value: 'visible', label: 'Show' },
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

/** What people like, by category. */
@Service()
export class AffinitiesStore {
  private readonly categoriesLoader = inject(CategoryLoader);
  private readonly segmentsLoader = inject(SegmentLoader);
  private readonly repository = inject(CategoryRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Categories, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Category> | undefined> {
    const found = this.categoriesLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Category | undefined> {
    return this.categoriesLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'visible' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(category: Category): readonly NextStep<CategoryStatus>[] {
    const next = nextCategoryStatuses(category);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(category: Category, status: CategoryStatus): Promise<Category> {
    const moved = await this.repository.change(category.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: CategoryDraft): Promise<Category> {
    const category = await this.repository.create(draft);
    this.refresh();
    return category;
  }

  async change(id: string, changes: Partial<CategoryDraft>): Promise<Category> {
    const category = await this.repository.change(id, changes);
    this.refresh();
    return category;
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
   * @param what the form, such as `tune-an-affinity`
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
        kind: `personalization/affinities/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
