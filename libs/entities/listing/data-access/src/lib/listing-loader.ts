import { ResourceRef, Service, effect, inject, untracked } from '@angular/core';
import {
  ListRequest,
  Page,
  Remembered,
  SharedLoad,
  startWith,
  toQueryParams,
} from '@marketplace/core/api/util';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import { LiveChanges } from '@marketplace/core/realtime/util';
import type { Listing } from '@marketplace/entities/listing/model';
import { ListingRepository } from './listing-repository';

/** How much of what somebody saw lately stays here. Never a burden. */
const LISTINGS = 200;
const PAGES = 20;

/**
 * Loads listings for a page, and follows what is asked for. Who comes from a list
 * sees at once what the list knew about one, and everybody what others change in
 * the meantime, such as how many are left.
 */
@Service()
export class ListingLoader extends KindLoader<Listing> {
  protected readonly repository = inject(ListingRepository);
  private readonly changes = inject(LiveChanges);
  private readonly seen = new Remembered<Listing>(LISTINGS);
  private readonly pages = new Remembered<Page<Listing>>(PAGES);

  protected override loadingOf(id: string): SharedLoad<Listing> {
    return {
      ...super.loadingOf(id),
      known: () => this.seen.get(this.idFor(id)),
      whenChanged: (reload) =>
        this.changes.listen(
          (change) => change.kind === 'listing' && change.id === id,
          reload,
        ),
    };
  }

  override many(
    ids: () => readonly string[],
  ): ResourceRef<readonly Listing[] | undefined> {
    const found = super.many(ids);
    const known = untracked(ids).map((id) => this.seen.get(this.idFor(id)));
    // All of them or none: a row that fills up in two steps jumps.
    if (known.length && known.every((one) => one !== undefined))
      startWith(found, known);
    return found;
  }

  override list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Listing> | undefined> {
    const found = super.list(request);
    startWith(found, this.pages.get(this.pageId(untracked(request))));
    effect(() => {
      const page = found.hasValue() ? found.value() : undefined;
      if (!page || found.isLoading()) return;
      this.pages.add(this.pageId(untracked(request)), page);
      this.remember(page.items);
    });
    return found;
  }

  /** For whoever finds listings without this loader, such as a search. */
  remember(listings: readonly Listing[]): void {
    for (const listing of listings) {
      this.seen.add(this.idFor(listing.id), listing);
    }
  }

  private pageId(request: ListRequest | undefined): string {
    return JSON.stringify(request && toQueryParams(request)) ?? 'no list';
  }
}
