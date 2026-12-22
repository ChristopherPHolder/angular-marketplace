import { Component, input, output } from '@angular/core';
import { BannersAction, BannersOffer } from '@marketplace/blocks/banners/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Countdown } from '@marketplace/design-system/countdown';
import { Icon } from '@marketplace/design-system/icon';
import { Promotion } from '@marketplace/entities/promotion/model';
import { PromotionTitlePipe } from '@marketplace/entities/promotion/ui';
import { StickyBannerFloating } from '../sticky-banner-floating';
import { StickyBannerOptions } from '../sticky-banner-options';

/** A bar over the whole width, above the menu of a phone. */
@Component({
  selector: 'blocks-sticky-banner-bottom-bar',
  imports: [
    BannersAction,
    BannersOffer,
    Countdown,
    Icon,
    PromotionTitlePipe,
    StickyBannerFloating,
    TextPipe,
  ],
  template: `@let one = promotions()[0];
    <div
      class="bar"
      blocksFloating
      role="region"
      [attr.aria-label]="one | promotionTitle"
    >
      <p>
        <strong><blocks-banners-offer [promotion]="one" /></strong>
        <span>{{ one | promotionTitle }}</span>
      </p>
      <ds-countdown
        class="left"
        [until]="one.endsAt"
        [labels]="{
          days: ('days' | text),
          hours: ('hrs' | text),
          minutes: ('min' | text),
          seconds: ('sec' | text),
        }"
        [label]="'Ends in' | text"
      />
      <blocks-banners-action
        [label]="options().label"
        [link]="options().link"
      />
      <button
        type="button"
        class="close"
        [attr.aria-label]="'Close' | text"
        (click)="closed.emit()"
      >
        <ds-icon name="close" />
      </button>
    </div>`,
  styleUrl: './sticky-banner-bottom-bar.scss',
})
export class StickyBannerBottomBar {
  readonly options = input.required<StickyBannerOptions>();
  readonly promotions = input.required<readonly Promotion[]>();
  readonly closed = output<void>();
}
