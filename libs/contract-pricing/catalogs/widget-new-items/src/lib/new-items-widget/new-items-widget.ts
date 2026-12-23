import { Component, inject } from '@angular/core';
import { CatalogsStore } from '@marketplace/contract-pricing/catalogs/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { CatalogRow } from '@marketplace/entities/catalog/ui';
import { NewItemsOptions, readNewItemsOptions } from '../new-items-options';

/** Catalogs being put together. */
@Component({
  selector: 'contract-pricing-new-items-widget',
  imports: [
    Arrangement,
    CatalogRow,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './new-items-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((catalogs.hasValue() && !catalogs.value().items.length))`,
  },
})
export class NewItemsWidget {
  private readonly widget = injectWidget<NewItemsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(CatalogsStore);
  protected readonly options = readNewItemsOptions(this.widget.options);
  protected readonly catalogs = this.store.list(() => ({
    sort: '-updatedAt',
    filters: { status: 'draft' },
    pageSize: this.options.count,
  }));
}
