import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import { ListRequest, Page, reloadOn } from '@marketplace/core/api/util';
import { NextStep } from '@marketplace/core/processes/util';
import { ItemLoader } from '@marketplace/entities/item/data-access';
import { Item } from '@marketplace/entities/item/model';
import {
  RecallLoader,
  RecallRepository,
} from '@marketplace/entities/recall/data-access';
import {
  Recall,
  RecallDraft,
  RecallStatus,
  nextRecallStatuses,
} from '@marketplace/entities/recall/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<RecallStatus>[] = [
  { value: 'open', label: 'Open again' },
  { value: 'done', label: 'Mark as done' },
  { value: 'cancelled', label: 'Cancel', isFinal: true },
];

/** Taking unsafe things back. */
@Service()
export class RecallsStore {
  private readonly recallsLoader = inject(RecallLoader);
  private readonly itemsLoader = inject(ItemLoader);
  private readonly repository = inject(RecallRepository);
  private readonly version = signal(0);

  /** Recalls, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Recall> | undefined> {
    const found = this.recallsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Recall | undefined> {
    return this.recallsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'draft' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(recall: Recall): readonly NextStep<RecallStatus>[] {
    const next = nextRecallStatuses(recall);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(recall: Recall, status: RecallStatus): Promise<Recall> {
    const moved = await this.repository.change(recall.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: RecallDraft): Promise<Recall> {
    const recall = await this.repository.create(draft);
    this.refresh();
    return recall;
  }

  async change(id: string, changes: Partial<RecallDraft>): Promise<Recall> {
    const recall = await this.repository.change(id, changes);
    this.refresh();
    return recall;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  items(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Item> | undefined> {
    return this.itemsLoader.list(request);
  }

  item(id: () => string | undefined): ResourceRef<Item | undefined> {
    return this.itemsLoader.one(id);
  }
}
