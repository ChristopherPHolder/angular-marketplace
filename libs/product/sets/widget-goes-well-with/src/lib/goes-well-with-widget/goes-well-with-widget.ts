import { Component, computed, inject } from '@angular/core';
import { rowsIn } from '@marketplace/core/catalog/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { SetsStore } from '@marketplace/product/sets/data-access';
import { GoesWellWithCarousel } from '../goes-well-with-carousel/goes-well-with-carousel';
import {
  GoesWellWithOptions,
  readGoesWellWithOptions,
} from '../goes-well-with-options';
import { GoesWellWithRecord } from '../goes-well-with-record';
import { GoesWellWithRows } from '../goes-well-with-rows/goes-well-with-rows';

/** Things that are often taken along. */
@Component({
  selector: 'product-goes-well-with-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    GoesWellWithCarousel,
    GoesWellWithRows,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './goes-well-with-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && (!listingId || (listing.hasValue() && !rows().length))`,
  },
})
export class GoesWellWithWidget {
  private readonly widget = injectWidget<GoesWellWithOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(SetsStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly design = this.widget.design ?? 'rows';
  protected readonly options = readGoesWellWithOptions(this.widget.options);
  protected readonly listing = this.store.one(() => this.listingId);
  protected readonly rows = computed(() =>
    this.listing.hasValue()
      ? rowsIn(this.listing.value()?.attributes[this.options.attribute]).map(
          ([what = '', why = '']): GoesWellWithRecord => ({ what, why }),
        )
      : [],
  );
}
