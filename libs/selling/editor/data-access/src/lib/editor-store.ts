import {
  ResourceRef,
  Service,
  computed,
  inject,
  resource,
} from '@angular/core';
import { ListRequest, Page, wholeList } from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { Notifications } from '@marketplace/core/notifications/util';
import { CategoryRepository } from '@marketplace/entities/category/data-access';
import { Category } from '@marketplace/entities/category/model';
import { Listing } from '@marketplace/entities/listing/model';
import {
  EditorValues,
  changedPart,
  toListingDraft,
} from '@marketplace/selling/editor/util';
import { InventoryStore } from '@marketplace/selling/inventory/data-access';

/** More than anybody looks through. */
const MOST_CATEGORIES = 500;
/** So many at once, and a file with a thousand rows doesn't stop the server. */
const AT_ONCE = 4;

/** What a seller writes, until it is on the market. */
@Service()
export class EditorStore {
  private readonly inventory = inject(InventoryStore);
  private readonly categoryRepository = inject(CategoryRepository);
  private readonly market = inject(MarketStore);
  private readonly notifications = inject(Notifications);

  /** The server knows whose it is, so nobody has to say. */
  private readonly owner = computed(() => ({
    sellerId: '',
    currency: this.market.configuration().currency,
  }));

  /** Everything there is to choose from. */
  categories(): ResourceRef<readonly Category[] | undefined> {
    const { market } = this.market.configuration();
    return resource({
      id: `editor:categories:${market}`,
      loader: () =>
        wholeList(
          (request) => this.categoryRepository.list(request),
          MOST_CATEGORIES,
        ),
    });
  }

  one(id: () => string | undefined): ResourceRef<Listing | undefined> {
    return this.inventory.one(id);
  }

  /** What isn't finished, or came back from us. */
  drafts(
    request: () => ListRequest = () => ({}),
  ): ResourceRef<Page<Listing> | undefined> {
    return this.inventory.list(() => ({
      sort: '-publishedAt',
      ...request(),
      filters: { status: 'draft,rejected' },
    }));
  }

  /** Nobody sees it yet. */
  keep(values: EditorValues): Promise<Listing> {
    return this.inventory.publish({
      ...toListingDraft(values, this.owner()),
      status: 'draft',
    });
  }

  /** We look at everything new before it goes live. */
  async publish(values: EditorValues): Promise<Listing> {
    const listing = await this.inventory.publish({
      ...toListingDraft(values, this.owner()),
      status: 'review',
    });
    this.tell(listing);
    return listing;
  }

  /** Only what is different, so nobody loses what somebody else changed. */
  save(
    listing: Listing,
    before: EditorValues,
    after: EditorValues,
  ): Promise<Listing> {
    return this.inventory.change(
      listing.id,
      changedPart(before, after, this.owner()),
    );
  }

  /** A draft that is good enough now, or one of ours that came back. */
  async handIn(listing: Listing): Promise<Listing> {
    const draft =
      listing.status === 'rejected'
        ? await this.inventory.move(listing, 'draft')
        : listing;
    const sent = await this.inventory.move(draft, 'review');
    this.tell(sent);
    return sent;
  }

  remove(ids: Iterable<string>): Promise<void> {
    return this.inventory.remove(ids);
  }

  /**
   * Many from a file, a few at a time.
   *
   * @returns the places of those that didn't work, to try again
   */
  async addAll(
    rows: readonly EditorValues[],
    status: 'draft' | 'review',
    progress: (done: number) => void = () => undefined,
  ): Promise<readonly number[]> {
    const failed: number[] = [];
    for (let start = 0; start < rows.length; start += AT_ONCE) {
      const results = await Promise.allSettled(
        rows.slice(start, start + AT_ONCE).map((values) =>
          this.inventory.publish({
            ...toListingDraft(values, this.owner()),
            status,
          }),
        ),
      );
      results.forEach((result, index) => {
        if (result.status === 'rejected') failed.push(start + index);
      });
      progress(Math.min(rows.length, start + AT_ONCE));
    }
    return failed;
  }

  private tell({ title }: Listing): void {
    this.notifications.push({
      topic: 'listing.published',
      text: '{title} is with us now. We tell you when it is live.',
      values: { title },
      tone: 'success',
    });
  }
}
