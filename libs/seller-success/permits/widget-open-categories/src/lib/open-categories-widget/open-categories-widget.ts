import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { CategoryCard } from '@marketplace/entities/category/ui';
import { PermitsStore } from '@marketplace/seller-success/permits/data-access';
import {
  OpenCategoriesOptions,
  readOpenCategoriesOptions,
} from '../open-categories-options';

/** Where anybody can list right away. */
@Component({
  selector: 'seller-success-open-categories-widget',
  imports: [
    Arrangement,
    CategoryCard,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './open-categories-widget.html',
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
export class OpenCategoriesWidget {
  private readonly widget = injectWidget<OpenCategoriesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PermitsStore);
  protected readonly options = readOpenCategoriesOptions(this.widget.options);
  protected readonly categories = this.store.categories(() => ({
    sort: 'position',
    filters: { status: 'visible' },
    pageSize: this.options.count,
  }));
}
