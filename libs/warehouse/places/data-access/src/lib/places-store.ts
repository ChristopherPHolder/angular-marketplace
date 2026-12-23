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
import {
  StoragePlaceLoader,
  StoragePlaceRepository,
} from '@marketplace/entities/storage-place/data-access';
import {
  StoragePlace,
  StoragePlaceDraft,
  StoragePlaceStatus,
  nextStoragePlaceStatuses,
} from '@marketplace/entities/storage-place/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<StoragePlaceStatus>[] = [
  { value: 'blocked', label: 'Block', isFinal: true },
  { value: 'open', label: 'Open again' },
  { value: 'closed', label: 'Close', isFinal: true },
];

/** Where each thing lies. */
@Service()
export class PlacesStore {
  private readonly storagePlacesLoader = inject(StoragePlaceLoader);
  private readonly repository = inject(StoragePlaceRepository);
  private readonly version = signal(0);

  /** Storage places, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<StoragePlace> | undefined> {
    const found = this.storagePlacesLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<StoragePlace | undefined> {
    return this.storagePlacesLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'open' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(storagePlace: StoragePlace): readonly NextStep<StoragePlaceStatus>[] {
    const next = nextStoragePlaceStatuses(storagePlace);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(
    storagePlace: StoragePlace,
    status: StoragePlaceStatus,
  ): Promise<StoragePlace> {
    const moved = await this.repository.change(storagePlace.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: StoragePlaceDraft): Promise<StoragePlace> {
    const storagePlace = await this.repository.create(draft);
    this.refresh();
    return storagePlace;
  }

  async change(
    id: string,
    changes: Partial<StoragePlaceDraft>,
  ): Promise<StoragePlace> {
    const storagePlace = await this.repository.change(id, changes);
    this.refresh();
    return storagePlace;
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
