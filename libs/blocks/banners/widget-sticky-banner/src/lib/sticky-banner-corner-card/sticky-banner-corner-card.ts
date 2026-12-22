import { Component, input, output } from '@angular/core';
import {
  BannersAction,
  BannersCode,
  BannersOffer,
} from '@marketplace/blocks/banners/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Countdown } from '@marketplace/design-system/countdown';
import { Icon } from '@marketplace/design-system/icon';
import { Promotion } from '@marketplace/entities/promotion/model';
import { PromotionTitlePipe } from '@marketplace/entities/promotion/ui';
import { StickyBannerFloating } from '../sticky-banner-floating';
import { StickyBannerOptions } from '../sticky-banner-options';

/** A small card in the corner, with the code and the time that is left. */
@Component({
  selector: 'blocks-sticky-banner-corner-card',
  imports: [
    BannersAction,
    BannersCode,
    BannersOffer,
    Countdown,
    Icon,
    PromotionTitlePipe,
    StickyBannerFloating,
    TextPipe,
  ],
  template: `@let one = promotions()[0];
    <div
      class="card"
      blocksFloating
      role="region"
      [attr.aria-label]="one | promotionTitle"
    >
      <div class="top">
        <strong><blocks-banners-offer [promotion]="one" /></strong>
        <button
          type="button"
          class="close"
          [attr.aria-label]="'Close' | text"
          (click)="closed.emit()"
        >
          <ds-icon name="close" />
        </button>
      </div>
      <div class="rest">
        <p>{{ one | promotionTitle }}</p>
        <ds-countdown
          [until]="one.endsAt"
          [labels]="{
            days: ('days' | text),
            hours: ('hrs' | text),
            minutes: ('min' | text),
            seconds: ('sec' | text),
          }"
          [label]="'Ends in' | text"
        />
        @if (one.code; as code) {
          <blocks-banners-code [code]="code" />
        }
        <blocks-banners-action
          [label]="options().label"
          [link]="options().link"
        />
      </div>
    </div>`,
  styleUrl: './sticky-banner-corner-card.scss',
})
export class StickyBannerCornerCard {
  readonly options = input.required<StickyBannerOptions>();
  readonly promotions = input.required<readonly Promotion[]>();
  readonly closed = output<void>();
}
