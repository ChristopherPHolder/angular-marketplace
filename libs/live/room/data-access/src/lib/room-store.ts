import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import { ListRequest, Page, reloadOn } from '@marketplace/core/api/util';
import { ListingLoader } from '@marketplace/entities/listing/data-access';
import { Listing } from '@marketplace/entities/listing/model';
import {
  LiveShowLoader,
  LiveShowRepository,
} from '@marketplace/entities/live-show/data-access';
import { LiveShow, LiveShowDraft } from '@marketplace/entities/live-show/model';

/** Where a show is watched. */
@Service()
export class RoomStore {
  private readonly liveShowsLoader = inject(LiveShowLoader);
  private readonly listingsLoader = inject(ListingLoader);
  private readonly repository = inject(LiveShowRepository);
  private readonly version = signal(0);

  /** Live shows, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<LiveShow> | undefined> {
    const found = this.liveShowsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<LiveShow | undefined> {
    return this.liveShowsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'scheduled' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  async add(draft: LiveShowDraft): Promise<LiveShow> {
    const liveShow = await this.repository.create(draft);
    this.refresh();
    return liveShow;
  }

  async change(id: string, changes: Partial<LiveShowDraft>): Promise<LiveShow> {
    const liveShow = await this.repository.change(id, changes);
    this.refresh();
    return liveShow;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  listings(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Listing> | undefined> {
    return this.listingsLoader.list(request);
  }

  listing(id: () => string | undefined): ResourceRef<Listing | undefined> {
    return this.listingsLoader.one(id);
  }
}
