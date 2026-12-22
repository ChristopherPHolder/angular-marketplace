import { Component, computed, input } from '@angular/core';
import { NumberPipe } from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  Promotion,
  promotionTitle,
} from '@marketplace/entities/promotion/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

/** A small square for a shelf or a dashboard: what it is and one number. */
@Component({
  selector: 'entity-promotion-tile',
  imports: [CardLink, Icon, MarketLink, NumberPipe],
  templateUrl: './promotion-tile.html',
  styleUrl: './promotion-tile.scss',
})
export class PromotionTile {
  readonly promotion = input.required<Promotion>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => promotionTitle(this.promotion()));
}
