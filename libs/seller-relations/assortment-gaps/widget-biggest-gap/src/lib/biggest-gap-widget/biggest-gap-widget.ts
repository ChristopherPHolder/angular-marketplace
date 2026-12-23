import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { CategoryCard } from '@marketplace/entities/category/ui';
import { AssortmentGapsStore } from '@marketplace/seller-relations/assortment-gaps/data-access';
import {
  BiggestGapOptions,
  readBiggestGapOptions,
} from '../biggest-gap-options';

/** Categories with the fewest listings. */
@Component({
  selector: 'seller-relations-biggest-gap-widget',
  imports: [
    Arrangement,
    CategoryCard,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './biggest-gap-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((categories.hasValue() && !categories.value().items.length))`,
  },
})
export class BiggestGapWidget {
  private readonly widget = injectWidget<BiggestGapOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(AssortmentGapsStore);
  protected readonly options = readBiggestGapOptions(this.widget.options);
  protected readonly categories = this.store.list(() => ({
    sort: 'listings',
    pageSize: this.options.count,
  }));
}
