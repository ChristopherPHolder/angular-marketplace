import { Component, input } from '@angular/core';
import { BannersOffer } from '@marketplace/blocks/banners/ui';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Promotion } from '@marketplace/entities/promotion/model';
import { PromotionTitlePipe } from '@marketplace/entities/promotion/ui';
import { PromoTileOptions } from '../promo-tile-options';

/**
 * All that run right now as a pile of cards. Each comes forward when it is
 * touched.
 */
@Component({
  selector: 'blocks-promo-tile-stacked',
  imports: [BannersOffer, DatePipe, MarketLink, PromotionTitlePipe, TextPipe],
  template: `<ul [style.--count]="promotions().length">
    @for (one of promotions(); track one.id) {
      <li [style.--at]="$index">
        <a [coreMarketLink]="options().link">
          <strong><blocks-banners-offer [promotion]="one" /></strong>
          <span>{{ one | promotionTitle }}</span>
          <time [attr.datetime]="one.endsAt">{{
            'Until {day}' | text: { day: (one.endsAt | date) }
          }}</time>
        </a>
      </li>
    }
  </ul>`,
  styleUrl: './promo-tile-stacked.scss',
})
export class PromoTileStacked {
  readonly options = input.required<PromoTileOptions>();
  readonly promotions = input.required<readonly Promotion[]>();
}
