import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { CatalogRow } from '@marketplace/entities/catalog/ui';
import { HostedCatalogsStore } from '@marketplace/procurement/hosted-catalogs/data-access';
import {
  CatalogsToRenewOptions,
  readCatalogsToRenewOptions,
} from '../catalogs-to-renew-options';

/** Catalogs whose validity runs out first. */
@Component({
  selector: 'procurement-catalogs-to-renew-widget',
  imports: [
    Arrangement,
    CatalogRow,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './catalogs-to-renew-widget.html',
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
export class CatalogsToRenewWidget {
  private readonly widget = injectWidget<CatalogsToRenewOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(HostedCatalogsStore);
  protected readonly options = readCatalogsToRenewOptions(this.widget.options);
  protected readonly catalogs = this.store.list(() => ({
    sort: 'validUntil',
    filters: { status: 'published' },
    pageSize: this.options.count,
  }));
}
