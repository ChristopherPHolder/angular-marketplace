import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { SellerCard } from '@marketplace/entities/seller/ui';
import { HomeStore } from '@marketplace/seller-relations/home/data-access';
import {
  NewThisMonthOptions,
  readNewThisMonthOptions,
} from '../new-this-month-options';

/** Sellers who joined lately. */
@Component({
  selector: 'seller-relations-new-this-month-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    SellerCard,
    TextPipe,
  ],
  templateUrl: './new-this-month-widget.html',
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
export class NewThisMonthWidget {
  private readonly widget = injectWidget<NewThisMonthOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(HomeStore);
  protected readonly options = readNewThisMonthOptions(this.widget.options);
  protected readonly sellers = this.store.list(() => ({
    sort: '-joinedAt',
    pageSize: this.options.count,
  }));
}
