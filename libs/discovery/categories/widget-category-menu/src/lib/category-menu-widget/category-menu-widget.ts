import { Component, computed, inject } from '@angular/core';
import { Router } from '@angular/router';
import { MarketStore } from '@marketplace/core/configuration/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { marketUrl } from '@marketplace/core/navigation/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { CategoriesStore } from '@marketplace/discovery/categories/data-access';
import { CategoryMenuColumns } from '../category-menu-columns/category-menu-columns';
import { groupCategories } from '../category-menu-group';
import { CategoryMenuIcons } from '../category-menu-icons/category-menu-icons';
import {
  CategoryMenuOptions,
  readCategoryMenuOptions,
} from '../category-menu-options';
import { CategoryMenuSkeleton } from '../category-menu-skeleton/category-menu-skeleton';
import { CategoryMenuTiles } from '../category-menu-tiles/category-menu-tiles';
import { CategoryMenuTree } from '../category-menu-tree/category-menu-tree';

/** Everything the market sorts its things by, with what belongs below it. */
@Component({
  selector: 'discovery-category-menu-widget',
  imports: [
    CategoryMenuColumns,
    CategoryMenuIcons,
    CategoryMenuSkeleton,
    CategoryMenuTiles,
    CategoryMenuTree,
    EmptyState,
    ErrorMessage,
    TextPipe,
  ],
  templateUrl: './category-menu-widget.html',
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
export class CategoryMenuWidget {
  private readonly widget = injectWidget<CategoryMenuOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(CategoriesStore);
  private readonly market = inject(MarketStore);
  private readonly router = inject(Router);
  protected readonly design = this.widget.design ?? 'tree';
  protected readonly options = readCategoryMenuOptions(this.widget.options);
  protected readonly categories = this.store.list(() => ({
    sort: 'position',
    filters: { status: 'visible' },
    pageSize: 100,
  }));
  protected readonly groups = computed(() =>
    groupCategories(
      this.categories.hasValue() ? (this.categories.value()?.items ?? []) : [],
    ),
  );

  protected open(id: string): void {
    const { market } = this.market.configuration();
    void this.router.navigateByUrl(
      marketUrl(market, `discovery/categories/category/${id}`),
    );
  }
}
