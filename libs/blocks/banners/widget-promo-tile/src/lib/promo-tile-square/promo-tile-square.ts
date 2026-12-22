import { Component, input } from '@angular/core';
import { BannersOffer } from '@marketplace/blocks/banners/ui';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Promotion } from '@marketplace/entities/promotion/model';
import { PromotionTitlePipe } from '@marketplace/entities/promotion/ui';
import { PromoTileOptions } from '../promo-tile-options';

/**
 * What it gives, as large as the tile allows, on a sun of the market’s color.
 */
@Component({
  selector: 'blocks-promo-tile-square',
  imports: [
    BannersOffer,
    DatePipe,
    Icon,
    MarketLink,
    PromotionTitlePipe,
    TextPipe,
  ],
  template: `@let one = promotions()[0];
    <a class="tile" [coreMarketLink]="options().link">
      <span class="name">{{ one | promotionTitle }}</span>
      <strong><blocks-banners-offer [promotion]="one" /></strong>
      <span class="foot"
        ><time [attr.datetime]="one.endsAt">{{
          'Until {day}' | text: { day: (one.endsAt | date) }
        }}</time>
        <ds-icon name="arrow-right" [size]="22"
      /></span>
    </a>`,
  styles: `
    .tile {
      position: relative;
      display: grid;
      grid-template-rows: auto 1fr auto;
      box-sizing: border-box;
      max-inline-size: 26rem;
      aspect-ratio: 1;
      overflow: hidden;
      padding: calc(var(--space) * 5);
      border-radius: var(--radius);
      background: color-mix(
        in srgb,
        var(--color-primary) 88%,
        var(--color-text)
      );
      color: var(--color-on-primary);
      font: 500 0.9375rem / 1.4 var(--font-body);
      text-decoration: none;
      isolation: isolate;
      container-type: inline-size;
    }
    .tile::before {
      position: absolute;
      z-index: -1;
      inset: 14% -22% -30% 14%;
      border-radius: 50%;
      background: var(--color-primary);
      transition: scale calc(var(--motion) * 2);
      content: '';
    }
    .tile:focus-visible {
      outline: 3px solid var(--color-focus);
      outline-offset: 2px;
    }
    strong {
      align-self: center;
      font: 800 clamp(2.5rem, 24cqi, 6rem) / 0.92 var(--font-heading);
      letter-spacing: -0.04em;
      text-wrap: balance;
    }
    .foot {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    @media (hover: hover) {
      .tile:hover::before {
        scale: 1.12;
      }
    }
  `,
})
export class PromoTileSquare {
  readonly options = input.required<PromoTileOptions>();
  readonly promotions = input.required<readonly Promotion[]>();
}
