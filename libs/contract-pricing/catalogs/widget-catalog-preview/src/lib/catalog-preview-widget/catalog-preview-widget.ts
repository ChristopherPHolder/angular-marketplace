import { Component, inject } from '@angular/core';
import { CatalogsStore } from '@marketplace/contract-pricing/catalogs/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { CatalogCard } from '@marketplace/entities/catalog/ui';
import {
  CatalogPreviewOptions,
  readCatalogPreviewOptions,
} from '../catalog-preview-options';

/** What a company sees when it buys. */
@Component({
  selector: 'contract-pricing-catalog-preview-widget',
  imports: [
    Arrangement,
    CatalogCard,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './catalog-preview-widget.html',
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
export class CatalogPreviewWidget {
  private readonly widget = injectWidget<CatalogPreviewOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(CatalogsStore);
  protected readonly options = readCatalogPreviewOptions(this.widget.options);
  protected readonly catalogs = this.store.list(() => ({
    sort: '-updatedAt',
    filters: { status: 'published' },
    pageSize: this.options.count,
  }));
}
