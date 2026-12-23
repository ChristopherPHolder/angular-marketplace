import { Component, inject } from '@angular/core';
import { IdentifiersStore } from '@marketplace/catalog-ops/identifiers/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  ChoicePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { ITEM_KIND_OPTIONS } from '@marketplace/entities/item/model';
import { ItemLabel, ItemTitlePipe } from '@marketplace/entities/item/ui';
import {
  DuplicatesFoundOptions,
  readDuplicatesFoundOptions,
} from '../duplicates-found-options';

/** Items with similar numbers, by name. */
@Component({
  selector: 'catalog-ops-duplicates-found-widget',
  imports: [
    ChoicePipe,
    EmptyState,
    ErrorMessage,
    ItemLabel,
    ItemTitlePipe,
    Link,
    LoadingState,
    MarketLink,
    MoneyPipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './duplicates-found-widget.html',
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
export class DuplicatesFoundWidget {
  private readonly widget = injectWidget<DuplicatesFoundOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(IdentifiersStore);
  protected readonly options = readDuplicatesFoundOptions(this.widget.options);
  protected readonly items = this.store.list(() => ({
    sort: 'name',
    pageSize: this.options.count,
  }));
  protected readonly kindOptions = ITEM_KIND_OPTIONS;
}
