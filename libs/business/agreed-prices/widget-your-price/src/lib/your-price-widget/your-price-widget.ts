import { Component, computed, inject } from '@angular/core';
import { AgreedPricesStore } from '@marketplace/business/agreed-prices/data-access';
import { rowsIn } from '@marketplace/core/catalog/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  AmountPipe,
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { YourPriceOptions, readYourPriceOptions } from '../your-price-options';
import { YourPriceRecord } from '../your-price-record';

/** What the company pays for this, by how many it takes. */
@Component({
  selector: 'business-your-price-widget',
  imports: [
    AmountPipe,
    DatePipe,
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './your-price-widget.html',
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
export class YourPriceWidget {
  private readonly widget = injectWidget<YourPriceOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(AgreedPricesStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly options = readYourPriceOptions(this.widget.options);
  protected readonly listing = this.store.one(() => this.listingId);
  protected readonly rows = computed(() =>
    this.listing.hasValue()
      ? rowsIn(this.listing.value()?.attributes[this.options.attribute]).map(
          ([from = '', price = '', until = '']): YourPriceRecord => ({
            from: Number(from),
            price: Number(price),
            until,
          }),
        )
      : [],
  );
}
