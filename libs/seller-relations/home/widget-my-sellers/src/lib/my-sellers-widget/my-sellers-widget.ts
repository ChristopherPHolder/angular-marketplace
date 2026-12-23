import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { SellerCard } from '@marketplace/entities/seller/ui';
import { HomeStore } from '@marketplace/seller-relations/home/data-access';
import { MySellersOptions, readMySellersOptions } from '../my-sellers-options';

/** The sellers you look after. */
@Component({
  selector: 'seller-relations-my-sellers-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    SellerCard,
    TextPipe,
  ],
  templateUrl: './my-sellers-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((sellers.hasValue() && !sellers.value().items.length))`,
  },
})
export class MySellersWidget {
  private readonly widget = injectWidget<MySellersOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(HomeStore);
  protected readonly options = readMySellersOptions(this.widget.options);
  protected readonly sellers = this.store.list(() => ({
    sort: '-sales',
    filters: { status: 'active' },
    pageSize: this.options.count,
  }));
}
