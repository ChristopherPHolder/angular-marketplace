import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { LotCard } from '@marketplace/entities/lot/ui';
import { CatalogsStore } from '@marketplace/saleroom/catalogs/data-access';
import {
  CatalogPreviewOptions,
  readCatalogPreviewOptions,
} from '../catalog-preview-options';

/** A first look at what comes under the hammer. */
@Component({
  selector: 'saleroom-catalog-preview-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    LotCard,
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
    '[hidden]': `options.whenEmpty === 'hide' && ((lots.hasValue() && !lots.value().items.length))`,
  },
})
export class CatalogPreviewWidget {
  private readonly widget = injectWidget<CatalogPreviewOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(CatalogsStore);
  protected readonly options = readCatalogPreviewOptions(this.widget.options);
  protected readonly lots = this.store.lots(() => ({
    sort: 'number',
    pageSize: this.options.count,
  }));
}
