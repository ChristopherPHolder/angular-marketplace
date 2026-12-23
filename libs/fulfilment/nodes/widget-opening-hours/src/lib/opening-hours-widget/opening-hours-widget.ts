import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { StoreLabel, StoreTitlePipe } from '@marketplace/entities/store/ui';
import { NodesStore } from '@marketplace/fulfilment/nodes/data-access';
import {
  OpeningHoursOptions,
  readOpeningHoursOptions,
} from '../opening-hours-options';

/** Which places are open and where. */
@Component({
  selector: 'fulfilment-opening-hours-widget',
  imports: [
    DatePipe,
    EmptyState,
    ErrorMessage,
    Link,
    LoadingState,
    MarketLink,
    NumberPipe,
    StoreLabel,
    StoreTitlePipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './opening-hours-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((stores.hasValue() && !stores.value().items.length))`,
  },
})
export class OpeningHoursWidget {
  private readonly widget = injectWidget<OpeningHoursOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(NodesStore);
  protected readonly options = readOpeningHoursOptions(this.widget.options);
  protected readonly stores = this.store.list(() => ({
    sort: 'openedAt',
    filters: { status: 'open' },
    pageSize: this.options.count,
  }));
}
