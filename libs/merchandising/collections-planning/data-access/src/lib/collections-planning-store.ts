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
  CollectionLoader,
  CollectionRepository,
} from '@marketplace/entities/collection/data-access';
import {
  Collection,
  CollectionDraft,
  CollectionStatus,
  nextCollectionStatuses,
} from '@marketplace/entities/collection/model';
import { SeasonLoader } from '@marketplace/entities/season/data-access';
import { Season } from '@marketplace/entities/season/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<CollectionStatus>[] = [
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

/** What goes live together, and when. */
@Service()
export class CollectionsPlanningStore {
  private readonly collectionsLoader = inject(CollectionLoader);
  private readonly seasonsLoader = inject(SeasonLoader);
  private readonly repository = inject(CollectionRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Collections, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Collection> | undefined> {
    const found = this.collectionsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Collection | undefined> {
    return this.collectionsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'draft' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(collection: Collection): readonly NextStep<CollectionStatus>[] {
    const next = nextCollectionStatuses(collection);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(
    collection: Collection,
    status: CollectionStatus,
  ): Promise<Collection> {
    const moved = await this.repository.change(collection.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: CollectionDraft): Promise<Collection> {
    const collection = await this.repository.create(draft);
    this.refresh();
    return collection;
  }

  async change(
    id: string,
    changes: Partial<CollectionDraft>,
  ): Promise<Collection> {
    const collection = await this.repository.change(id, changes);
    this.refresh();
    return collection;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  seasons(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Season> | undefined> {
    return this.seasonsLoader.list(request);
  }

  season(id: () => string | undefined): ResourceRef<Season | undefined> {
    return this.seasonsLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `fill-a-collection-by-rules`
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
        kind: `merchandising/collections-planning/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
