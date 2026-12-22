import { Component, inject } from '@angular/core';
import { BannersStore } from '@marketplace/blocks/banners/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { PromoTileOptions, readPromoTileOptions } from '../promo-tile-options';
import { PromoTileSkeleton } from '../promo-tile-skeleton/promo-tile-skeleton';
import { PromoTileSquare } from '../promo-tile-square/promo-tile-square';
import { PromoTileStacked } from '../promo-tile-stacked/promo-tile-stacked';
import { PromoTileTall } from '../promo-tile-tall/promo-tile-tall';
import { PromoTileWide } from '../promo-tile-wide/promo-tile-wide';

/** One promotion as a tile that stands between other things. */
@Component({
  selector: 'blocks-promo-tile-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    PromoTileSkeleton,
    PromoTileSquare,
    PromoTileStacked,
    PromoTileTall,
    PromoTileWide,
    TextPipe,
  ],
  templateUrl: './promo-tile-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((promotions.hasValue() && !promotions.value().items.length))`,
  },
})
export class PromoTileWidget {
  private readonly widget = injectWidget<PromoTileOptions>();
  private readonly store = inject(BannersStore);
  protected readonly design = this.widget.design ?? 'square';
  protected readonly options = readPromoTileOptions(this.widget.options);
  protected readonly promotions = this.store.promotions(() => ({
    filters: { status: 'active' },
    sort: 'endsAt',
    pageSize: this.design === 'stacked' ? this.options.count : 1,
  }));
}
