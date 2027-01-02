import { Component, computed, input, output } from '@angular/core';
import { TextPipe, TimeSincePipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Avatar } from '@marketplace/design-system/avatar';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingPricePipe } from '@marketplace/entities/listing/ui';
import { Seller } from '@marketplace/entities/seller/model';
import { SellerCardLetter } from '../seller-card-letter/seller-card-letter';
import { SellerCardOptions } from '../seller-card-options';
import { injectContact } from '../seller-contact';

/**
 * For the buttons of a page: who sells it and how to reach them, the quickest
 * way first. In the bar at the bottom of a phone it is the price and that button.
 */
@Component({
  selector: 'listing-seller-card-bar',
  imports: [
    Avatar,
    Button,
    Icon,
    ListingPricePipe,
    MarketLink,
    SellerCardLetter,
    TextPipe,
    TimeSincePipe,
  ],
  templateUrl: './seller-card-bar.html',
  styleUrl: './seller-card-bar.scss',
})
export class SellerCardBar {
  readonly seller = input.required<Seller>();
  readonly canWrite = input.required<boolean>();
  readonly options = input.required<SellerCardOptions>();
  /** What they sell on this page. */
  readonly listing = input<Listing>();
  readonly asked = output<void>();

  protected readonly phone = computed(() =>
    this.options().contact === 'message'
      ? undefined
      : this.seller().contactPhone,
  );
  protected readonly contact = injectContact(() => ({
    phone: this.phone() ?? '',
    takesChats: this.seller().contactByChat !== false,
    options: this.options(),
    title: this.listing()?.title,
  }));
}
