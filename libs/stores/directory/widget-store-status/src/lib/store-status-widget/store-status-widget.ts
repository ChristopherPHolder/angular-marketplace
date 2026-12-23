import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { StoreCard } from '@marketplace/entities/store/ui';
import { DirectoryStore } from '@marketplace/stores/directory/data-access';
import {
  StoreStatusOptions,
  readStoreStatusOptions,
} from '../store-status-options';
import { StoreStatusTable } from '../store-status-table/store-status-table';

/** Every store, and whether it is open. */
@Component({
  selector: 'stores-store-status-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    StoreCard,
    StoreStatusTable,
    TextPipe,
  ],
  templateUrl: './store-status-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((stores.hasValue() && !stores.value().items.length))`,
  },
})
export class StoreStatusWidget {
  private readonly widget = injectWidget<StoreStatusOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(DirectoryStore);
  protected readonly design = this.widget.design ?? 'cards';
  protected readonly options = readStoreStatusOptions(this.widget.options);
  protected readonly stores = this.store.list(() => ({
    sort: 'name',
    pageSize: this.options.count,
  }));
}
