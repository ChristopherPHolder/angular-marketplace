import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { CompanyRow } from '@marketplace/entities/company/ui';
import { BrandStoresStore } from '@marketplace/merchandising/brand-stores/data-access';
import {
  StaleStoresOptions,
  readStaleStoresOptions,
} from '../stale-stores-options';

/** Brands that paused their page. */
@Component({
  selector: 'merchandising-stale-stores-widget',
  imports: [
    Arrangement,
    CompanyRow,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './stale-stores-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((companies.hasValue() && !companies.value().items.length))`,
  },
})
export class StaleStoresWidget {
  private readonly widget = injectWidget<StaleStoresOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(BrandStoresStore);
  protected readonly options = readStaleStoresOptions(this.widget.options);
  protected readonly companies = this.store.list(() => ({
    sort: 'since',
    filters: { status: 'paused' },
    pageSize: this.options.count,
  }));
}
