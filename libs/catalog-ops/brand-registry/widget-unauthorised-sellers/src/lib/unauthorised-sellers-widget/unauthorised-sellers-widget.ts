import { Component, inject } from '@angular/core';
import { BrandRegistryStore } from '@marketplace/catalog-ops/brand-registry/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ItemRow } from '@marketplace/entities/item/ui';
import {
  UnauthorisedSellersOptions,
  readUnauthorisedSellersOptions,
} from '../unauthorised-sellers-options';

/** Branded items with no approval. */
@Component({
  selector: 'catalog-ops-unauthorised-sellers-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    ItemRow,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './unauthorised-sellers-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((items.hasValue() && !items.value().items.length))`,
  },
})
export class UnauthorisedSellersWidget {
  private readonly widget = injectWidget<UnauthorisedSellersOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(BrandRegistryStore);
  protected readonly options = readUnauthorisedSellersOptions(
    this.widget.options,
  );
  protected readonly items = this.store.items(() => ({
    sort: '-updatedAt',
    filters: { status: 'review' },
    pageSize: this.options.count,
  }));
}
