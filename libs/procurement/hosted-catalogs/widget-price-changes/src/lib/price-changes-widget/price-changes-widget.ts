import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  ChoicePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { ITEM_KIND_OPTIONS } from '@marketplace/entities/item/model';
import { ItemLabel, ItemTitlePipe } from '@marketplace/entities/item/ui';
import { HostedCatalogsStore } from '@marketplace/procurement/hosted-catalogs/data-access';
import {
  PriceChangesOptions,
  readPriceChangesOptions,
} from '../price-changes-options';

/** What was changed in the catalogs, newest first. */
@Component({
  selector: 'procurement-price-changes-widget',
  imports: [
    ChoicePipe,
    EmptyState,
    ErrorMessage,
    ItemLabel,
    ItemTitlePipe,
    LoadingState,
    MoneyPipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './price-changes-widget.html',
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
    tbody th {
      font-weight: 600;
      text-align: start;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((items.hasValue() && !items.value().items.length))`,
  },
})
export class PriceChangesWidget {
  private readonly widget = injectWidget<PriceChangesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(HostedCatalogsStore);
  protected readonly options = readPriceChangesOptions(this.widget.options);
  protected readonly items = this.store.items(() => ({
    sort: '-updatedAt',
    pageSize: this.options.count,
  }));
  protected readonly kindOptions = ITEM_KIND_OPTIONS;
}
