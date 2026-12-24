import { Component, computed, input, output, signal } from '@angular/core';
import { TextPipe, TimeSincePipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Avatar } from '@marketplace/design-system/avatar';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import {
  SELLER_KIND_OPTIONS,
  Seller,
  sellerOption,
} from '@marketplace/entities/seller/model';
import { SellerTitlePipe } from '@marketplace/entities/seller/ui';
import { SellerCardOptions } from '../seller-card-options';
import { SellerCardLetter } from '../seller-card-letter/seller-card-letter';
import { injectContact } from '../seller-contact';

/** Who it is in a few words, and every way to reach them as a button of its own. */
@Component({
  selector: 'listing-seller-card-contact-box',
  imports: [
    Avatar,
    Button,
    Icon,
    MarketLink,
    SellerCardLetter,
    SellerTitlePipe,
    TextPipe,
    TimeSincePipe,
  ],
  templateUrl: './seller-card-contact-box.html',
  styleUrl: './seller-card-contact-box.scss',
})
export class SellerCardContactBox {
  readonly seller = input.required<Seller>();
  readonly canWrite = input.required<boolean>();
  readonly options = input.required<SellerCardOptions>();
  readonly listingId = input<string>();
  /** What they sell on this page. */
  readonly about = input<string>();
  readonly asked = output<void>();

  protected readonly isShown = signal(false);
  protected readonly kind = computed(
    () => sellerOption(SELLER_KIND_OPTIONS, this.seller().kind).label,
  );
  protected readonly phone = computed(() =>
    this.options().contact === 'message'
      ? undefined
      : this.seller().contactPhone,
  );
  /** Enough to see that there is one. */
  protected readonly start = computed(() => {
    const number = this.phone()?.replace(/^\s*\+\d+\s+/, '') ?? '';
    return number.replace(/\D/g, '').slice(0, 3);
  });
  protected readonly contact = injectContact(() => ({
    phone: this.phone() ?? '',
    takesChats: this.seller().contactByChat !== false,
    options: this.options(),
    title: this.about(),
  }));
}
