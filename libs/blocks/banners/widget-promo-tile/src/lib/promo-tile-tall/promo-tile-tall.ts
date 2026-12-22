import { Component, input } from '@angular/core';
import { BannersAction, BannersOffer } from '@marketplace/blocks/banners/ui';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Promotion } from '@marketplace/entities/promotion/model';
import { PromotionTitlePipe } from '@marketplace/entities/promotion/ui';
import { PromoTileOptions } from '../promo-tile-options';

/**
 * A poster: the offer runs up the side, and everything else stands at the
 * foot.
 */
@Component({
  selector: 'blocks-promo-tile-tall',
  imports: [
    BannersAction,
    BannersOffer,
    DatePipe,
    PromotionTitlePipe,
    TextPipe,
  ],
  template: `@let one = promotions()[0];
    <div class="poster">
      <strong><blocks-banners-offer [promotion]="one" /></strong>
      <div class="foot">
        <h3>{{ one | promotionTitle }}</h3>
        <p>
          <time [attr.datetime]="one.endsAt">{{
            'Until {day}' | text: { day: (one.endsAt | date) }
          }}</time>
        </p>
        <blocks-banners-action
          [label]="options().label"
          [link]="options().link"
        />
      </div>
    </div>`,
  styles: `
    .poster {
      display: grid;
      grid-template-columns: auto 1fr;
      box-sizing: border-box;
      max-inline-size: 22rem;
      min-block-size: 30rem;
      overflow: hidden;
      border: 1px solid var(--color-border);
      border-radius: var(--radius);
      background:
        repeating-linear-gradient(
          -45deg,
          transparent 0 calc(var(--space) * 3),
          color-mix(in srgb, var(--color-primary) 9%, transparent)
            calc(var(--space) * 3) calc(var(--space) * 6)
        ),
        var(--color-surface);
      color: var(--color-text);
      font-family: var(--font-body);
    }
    strong {
      padding: calc(var(--space) * 5) calc(var(--space) * 3);
      background: var(--color-text);
      color: var(--color-background);
      font: 800 clamp(2.25rem, 13cqi, 3.5rem) / 1 var(--font-heading);
      letter-spacing: -0.03em;
      writing-mode: vertical-rl;
      rotate: 180deg;
    }
    .foot {
      align-self: end;
      display: grid;
      justify-items: start;
      gap: calc(var(--space) * 3);
      padding: calc(var(--space) * 5);
      background: linear-gradient(transparent, var(--color-surface) 30%);
    }
    h3 {
      margin: 0;
      font: 600 1.625rem / 1.15 var(--font-heading);
      overflow-wrap: anywhere;
    }
    p {
      margin: 0;
      color: var(--color-text-muted);
      font-size: 0.875rem;
    }
  `,
})
export class PromoTileTall {
  readonly options = input.required<PromoTileOptions>();
  readonly promotions = input.required<readonly Promotion[]>();
}
