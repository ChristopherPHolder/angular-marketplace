import { Component, computed, inject } from '@angular/core';
import { AgreedPricesStore } from '@marketplace/business/agreed-prices/data-access';
import { rowsIn } from '@marketplace/core/catalog/util';
import {
  AmountPipe,
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { YourPriceOptions, readYourPriceOptions } from '../your-price-options';
import { YourPriceRecord } from '../your-price-record';

/** What the company pays for this, by how many it takes. */
@Component({
  selector: 'business-your-price-widget',
  imports: [
    AmountPipe,
    DatePipe,
    NumberPipe,
    Table,
    TableContainer,
    TextPipe,
    WidgetFrame,
  ],
  templateUrl: './your-price-widget.html',
  styles: `
    :host {
      display: block;
    }
  `,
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
