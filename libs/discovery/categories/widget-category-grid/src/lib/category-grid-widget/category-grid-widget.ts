import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Link } from '@marketplace/design-system/link';
import { CategoriesStore } from '@marketplace/discovery/categories/data-access';
import { CategoryGridCircles } from '../category-grid-circles/category-grid-circles';
import { CategoryGridEqual } from '../category-grid-equal/category-grid-equal';
import {
  CategoryGridOptions,
  readCategoryGridOptions,
} from '../category-grid-options';
import { CategoryGridSkeleton } from '../category-grid-skeleton/category-grid-skeleton';

/** Categories as pictures, to start from. */
@Component({
  selector: 'discovery-category-grid-widget',
  imports: [
    CategoryGridCircles,
    CategoryGridEqual,
    CategoryGridSkeleton,
    EmptyState,
    ErrorMessage,
    Link,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './category-grid-widget.html',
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
    a[dsLink] {
      display: inline-block;
      margin-block-start: calc(var(--space) * 4);
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((categories.hasValue() && !categories.value().items.length))`,
  },
})
export class CategoryGridWidget {
  private readonly widget = injectWidget<CategoryGridOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(CategoriesStore);
  protected readonly design = this.widget.design ?? 'equal';
  protected readonly options = readCategoryGridOptions(this.widget.options);
  protected readonly categories = this.store.list(() => ({
    sort: 'position',
    filters: { status: 'visible' },
    pageSize: 60,
  }));
  protected readonly shown = computed(() => {
    const all = this.categories.hasValue()
      ? (this.categories.value()?.items ?? [])
      : [];
    const fitting = all.filter(({ listings }) => listings > 0);
    return (fitting.length ? fitting : all).slice(0, this.options.count);
  });
}
