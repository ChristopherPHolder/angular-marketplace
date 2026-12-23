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
import { AssortmentStore } from '@marketplace/merchandising/assortment/data-access';
import { GapsOptions, readGapsOptions } from '../gaps-options';

/** Items that are not complete yet. */
@Component({
  selector: 'merchandising-gaps-widget',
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
  templateUrl: './gaps-widget.html',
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
export class GapsWidget {
  private readonly widget = injectWidget<GapsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(AssortmentStore);
  protected readonly options = readGapsOptions(this.widget.options);
  protected readonly items = this.store.items(() => ({
    sort: 'completeness',
    filters: { status: 'review' },
    pageSize: this.options.count,
  }));
  protected readonly kindOptions = ITEM_KIND_OPTIONS;
}
