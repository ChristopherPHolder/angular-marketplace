import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Alert } from '@marketplace/design-system/alert';
import { Listing } from '@marketplace/entities/listing/model';
import {
  Promotion,
  PromotionDraft,
} from '@marketplace/entities/promotion/model';
import { greatestShare, priceWith } from '@marketplace/selling/promotions/util';

/** More than this is often a typing error. */
const STEEP = 0.5;
const SHOWN = 5;

/** What a promotion does to the seller's own prices, and what to think about before it starts. */
@Component({
  selector: 'selling-promotion-check',
  imports: [Alert, DatePipe, MoneyPipe, TextPipe],
  templateUrl: './promotion-check.html',
  styleUrl: './promotion-check.scss',
})
export class PromotionCheck {
  readonly promotion = input.required<PromotionDraft>();
  readonly listings = input.required<readonly Listing[]>();
  /** Others that run at the same time. */
  readonly others = input<readonly Promotion[]>([]);

  protected readonly isSteep = computed(
    () =>
      greatestShare(
        this.promotion(),
        this.listings().map(({ price }) => price),
      ) > STEEP,
  );
  protected readonly prices = computed(() =>
    this.promotion().kind === 'free-delivery'
      ? []
      : this.listings()
          .slice(0, SHOWN)
          .map((listing) => ({
            listing,
            ...priceWith(this.promotion(), listing.price),
          })),
  );
}
