import { Component, inject } from '@angular/core';
import { BannersStore } from '@marketplace/blocks/banners/data-access';
import { BannersCode, BannersOffer } from '@marketplace/blocks/banners/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { PromotionTitlePipe } from '@marketplace/entities/promotion/ui';
import { PromoTileOptions, readPromoTileOptions } from '../promo-tile-options';
import { PromoTileSkeleton } from '../promo-tile-skeleton/promo-tile-skeleton';

/**
 * The promotion that ends first, as a ticket that stands between other things.
 */
@Component({
  selector: 'blocks-promo-tile-widget',
  imports: [
    BannersCode,
    BannersOffer,
    Button,
    DatePipe,
    EmptyState,
    ErrorMessage,
    MarketLink,
    PromoTileSkeleton,
    PromotionTitlePipe,
    TextPipe,
  ],
  templateUrl: './promo-tile-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    .ticket {
      --hole: calc(var(--space) * 2.5);
      display: grid;
      border-radius: var(--radius);
      background: var(--color-surface);
      color: var(--color-text);
      font: 400 0.875rem / 1.5 var(--font-body);
      filter: drop-shadow(
        0 1px 1px color-mix(in srgb, var(--color-text) 25%, transparent)
      );
    }
    .stub {
      display: grid;
      place-items: center;
      padding: calc(var(--space) * 6) calc(var(--space) * 5);
      border-radius: var(--radius) var(--radius) 0 0;
      background: var(--color-primary);
      color: var(--color-on-primary);
      font: 800 clamp(1.75rem, 7cqi, 2.75rem) / 1 var(--font-heading);
      text-align: center;
      text-wrap: balance;
      mask:
        radial-gradient(circle var(--hole) at 0 100%, transparent 97%, #000)
          left / 51% 100% no-repeat,
        radial-gradient(circle var(--hole) at 100% 100%, transparent 97%, #000)
          right / 51% 100% no-repeat;
    }
    .rest {
      padding: calc(var(--space) * 5) calc(var(--space) * 6);
      border-block-start: 2px dashed var(--color-border);
      mask:
        radial-gradient(circle var(--hole) at 0 0, transparent 97%, #000) left /
          51% 100% no-repeat,
        radial-gradient(circle var(--hole) at 100% 0, transparent 97%, #000)
          right / 51% 100% no-repeat;
    }
    h3 {
      margin: 0;
      font: 600 1.25rem / 1.25 var(--font-heading);
    }
    p {
      display: grid;
      margin: calc(var(--space) * 1) 0 calc(var(--space) * 4);
      color: var(--color-text-muted);
    }
    .buttons {
      display: flex;
      flex-wrap: wrap;
      gap: calc(var(--space) * 2);
    }
    @container (width >= 30rem) {
      .ticket {
        grid-template-columns: minmax(9rem, 2fr) 5fr;
      }
      .stub {
        border-radius: var(--radius) 0 0 var(--radius);
        mask:
          radial-gradient(circle var(--hole) at 100% 0, transparent 97%, #000)
            top / 100% 51% no-repeat,
          radial-gradient(
              circle var(--hole) at 100% 100%,
              transparent 97%,
              #000
            )
            bottom / 100% 51% no-repeat;
      }
      .rest {
        border-block-start: 0;
        border-inline-start: 2px dashed var(--color-border);
        mask:
          radial-gradient(circle var(--hole) at 0 0, transparent 97%, #000)
            top / 100% 51% no-repeat,
          radial-gradient(circle var(--hole) at 0 100%, transparent 97%, #000)
            bottom / 100% 51% no-repeat;
      }
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((promotions.hasValue() && !promotions.value().items.length))`,
  },
})
export class PromoTileWidget {
  private readonly widget = injectWidget<PromoTileOptions>();
  private readonly store = inject(BannersStore);
  protected readonly options = readPromoTileOptions(this.widget.options);
  protected readonly promotions = this.store.promotions(() => ({
    filters: { status: 'active' },
    sort: 'endsAt',
    pageSize: 1,
  }));
}
