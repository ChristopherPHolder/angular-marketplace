import { Component, computed, input } from '@angular/core';

import { Icon } from '@marketplace/design-system/icon';
import {
  Promotion,
  promotionTitle,
} from '@marketplace/entities/promotion/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

/** Its name in a line of text, with a small icon. */
@Component({
  selector: 'entity-promotion-label',
  imports: [Icon, MarketLink],
  templateUrl: './promotion-label.html',
  styleUrl: './promotion-label.scss',
})
export class PromotionLabel {
  readonly promotion = input.required<Promotion>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => promotionTitle(this.promotion()));
}
