import { Component, computed, inject } from '@angular/core';
import { rowsIn } from '@marketplace/core/catalog/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { SetsStore } from '@marketplace/product/sets/data-access';
import { SubstitutesCarousel } from '../substitutes-carousel/substitutes-carousel';
import {
  SubstitutesOptions,
  readSubstitutesOptions,
} from '../substitutes-options';
import { SubstitutesRecord } from '../substitutes-record';
import { SubstitutesRows } from '../substitutes-rows/substitutes-rows';

/** What can stand in when this one is gone. */
@Component({
  selector: 'product-substitutes-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    SubstitutesCarousel,
    SubstitutesRows,
    TextPipe,
  ],
  templateUrl: './substitutes-widget.html',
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
export class SubstitutesWidget {
  private readonly widget = injectWidget<SubstitutesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(SetsStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly design = this.widget.design ?? 'rows';
  protected readonly options = readSubstitutesOptions(this.widget.options);
  protected readonly listing = this.store.one(() => this.listingId);
  protected readonly rows = computed(() =>
    this.listing.hasValue()
      ? rowsIn(this.listing.value()?.attributes[this.options.attribute]).map(
          ([what = '', differs = '', price = '']): SubstitutesRecord => ({
            what,
            differs,
            price: Number(price),
          }),
        )
      : [],
  );
}
