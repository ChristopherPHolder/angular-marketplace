import { Component, input, output, signal } from '@angular/core';
import {
  BannersAction,
  BannersCode,
  BannersOffer,
} from '@marketplace/blocks/banners/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { Promotion } from '@marketplace/entities/promotion/model';
import { PromotionTitlePipe } from '@marketplace/entities/promotion/ui';
import { StickyBannerFloating } from '../sticky-banner-floating';
import { StickyBannerOptions } from '../sticky-banner-options';

/**
 * Only a tab at the side of the screen. What it says slides out when somebody
 * asks.
 */
@Component({
  selector: 'blocks-sticky-banner-side-tab',
  imports: [
    BannersAction,
    BannersCode,
    BannersOffer,
    Button,
    Icon,
    PromotionTitlePipe,
    StickyBannerFloating,
    TextPipe,
  ],
  template: `@let one = promotions()[0];
    <div class="side" blocksFloating [class.open]="isOpen()">
      <button
        type="button"
        class="tab"
        [attr.aria-expanded]="isOpen()"
        (click)="isOpen.set(!isOpen())"
      >
        <ds-icon name="gift" />
        <span><blocks-banners-offer [promotion]="one" /></span>
      </button>
      <div class="panel" [attr.inert]="isOpen() ? null : ''">
        <h3>{{ one | promotionTitle }}</h3>
        @if (one.terms; as terms) {
          <p>{{ terms }}</p>
        }
        @if (one.code; as code) {
          <blocks-banners-code [code]="code" />
        }
        <blocks-banners-action
          [label]="options().label"
          [link]="options().link"
        />
        <button
          type="button"
          dsButton
          variant="ghost"
          size="small"
          (click)="closed.emit()"
        >
          {{ 'Don’t show this again' | text }}
        </button>
      </div>
    </div>`,
  styleUrl: './sticky-banner-side-tab.scss',
  host: { '(keydown.escape)': 'isOpen.set(false)' },
})
export class StickyBannerSideTab {
  readonly options = input.required<StickyBannerOptions>();
  readonly promotions = input.required<readonly Promotion[]>();
  readonly closed = output<void>();

  protected readonly isOpen = signal(false);
}
