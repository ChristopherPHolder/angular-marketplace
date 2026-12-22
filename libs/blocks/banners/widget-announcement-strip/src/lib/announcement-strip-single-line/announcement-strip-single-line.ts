import { Component, input, output } from '@angular/core';
import { BannersOffer } from '@marketplace/blocks/banners/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Promotion } from '@marketplace/entities/promotion/model';
import { PromotionTitlePipe } from '@marketplace/entities/promotion/ui';
import { AnnouncementStripOptions } from '../announcement-strip-options';

/** One line in ink, with the one that ends first. */
@Component({
  selector: 'blocks-announcement-strip-single-line',
  imports: [BannersOffer, Icon, MarketLink, PromotionTitlePipe, TextPipe],
  template: `@let one = promotions()[0];
    <div class="strip">
      <p>
        <strong>{{ one | promotionTitle }}</strong>
        <span><blocks-banners-offer [promotion]="one" /></span>
        @if (options().label) {
          <a [coreMarketLink]="options().link"
            >{{ options().label | text }} <ds-icon name="arrow-right"
          /></a>
        }
      </p>
      <button
        type="button"
        class="close"
        [attr.aria-label]="'Close' | text"
        (click)="closed.emit()"
      >
        <ds-icon name="close" />
      </button>
    </div>`,
  styleUrl: './announcement-strip-single-line.scss',
})
export class AnnouncementStripSingleLine {
  readonly options = input.required<AnnouncementStripOptions>();
  readonly promotions = input.required<readonly Promotion[]>();
  readonly closed = output<void>();
}
