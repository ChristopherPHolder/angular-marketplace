import { Component, computed, inject, input } from '@angular/core';
import { Attempt } from '@marketplace/core/errors/util';
import { KindLabel } from '@marketplace/core/kinds/ui';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Navigation } from '@marketplace/core/navigation/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { Card } from '@marketplace/design-system/card';
import {
  Listing,
  LISTING_KIND,
  ListingDraft,
} from '@marketplace/entities/listing/model';
import { ListingPicture } from '@marketplace/entities/listing/ui';
import { InventoryStore } from '@marketplace/selling/inventory/data-access';

/** Something that was sold or is over: how it went, and a way to offer it again. */
@Component({
  selector: 'selling-archived-listing',
  imports: [
    Alert,
    Button,
    Card,
    DatePipe,
    KindLabel,
    ListingPicture,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './archived-listing.html',
  styleUrl: './archived-listing.scss',
})
export class ArchivedListing {
  protected readonly listingKind = LISTING_KIND;
  private readonly store = inject(InventoryStore);
  private readonly navigation = inject(Navigation);

  readonly listing = input.required<Listing>();
  readonly canManage = input(false);

  /** What is sold stays sold. The next one of its kind is a listing of its own. */
  protected readonly isSold = computed(() => this.listing().status === 'sold');
  protected readonly work = new Attempt();

  protected goOn(): Promise<boolean> {
    return this.work.run(() => this.store.move(this.listing(), 'live'));
  }

  protected async sellAnother(): Promise<void> {
    await this.work.run(async () => {
      const { id } = await this.store.add(draftLike(this.listing()));
      await this.navigation.open(`selling/editor/edit-a-listing/${id}`);
    });
  }

  protected remove(): Promise<boolean> {
    return this.work.run(() => this.store.remove([this.listing().id]));
  }
}

/** Everything a buyer reads, and nothing of how the last one went. */
function draftLike({
  type,
  title,
  description,
  price,
  per,
  saleMode,
  sellerId,
  categoryId,
  attributes,
  pictures,
  videoAddress,
  location,
}: Listing): ListingDraft {
  return {
    type,
    title,
    description,
    price,
    per,
    saleMode,
    sellerId,
    categoryId,
    attributes,
    pictures,
    videoAddress,
    location,
    quantity: 1,
    status: 'draft',
  };
}
