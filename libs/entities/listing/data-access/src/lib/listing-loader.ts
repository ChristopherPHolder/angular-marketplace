import { Service, inject } from '@angular/core';
import { SharedLoad } from '@marketplace/core/api/util';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import { LiveChanges } from '@marketplace/core/realtime/util';
import type { Listing } from '@marketplace/entities/listing/model';
import { ListingRepository } from './listing-repository';

/**
 * Loads listings for a page, and follows what is asked for. Everybody sees what
 * others change in the meantime, such as how many are left.
 */
@Service()
export class ListingLoader extends KindLoader<Listing> {
  protected readonly repository = inject(ListingRepository);
  private readonly changes = inject(LiveChanges);

  protected override loadingOf(id: string): SharedLoad<Listing> {
    return {
      ...super.loadingOf(id),
      whenChanged: (reload) =>
        this.changes.listen(
          (change) => change.kind === 'listing' && change.id === id,
          reload,
        ),
    };
  }
}
