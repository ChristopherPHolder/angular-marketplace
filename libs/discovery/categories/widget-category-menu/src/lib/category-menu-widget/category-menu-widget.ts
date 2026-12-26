import { Component, computed, inject } from '@angular/core';
import { Router } from '@angular/router';
import { MarketStore } from '@marketplace/core/configuration/util';
import { marketUrl } from '@marketplace/core/navigation/util';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { CategoriesStore } from '@marketplace/discovery/categories/data-access';
import { groupCategories } from '../category-menu-group';
import {
  CategoryMenuOptions,
  readCategoryMenuOptions,
} from '../category-menu-options';
import { CategoryMenuTiles } from '../category-menu-tiles/category-menu-tiles';
import { CategoryMenuTree } from '../category-menu-tree/category-menu-tree';

/** Everything the market sorts its things by, with what belongs below it. */
@Component({
  selector: 'discovery-category-menu-widget',
  imports: [CategoryMenuTiles, CategoryMenuTree, WidgetFrame],
  templateUrl: './category-menu-widget.html',
  styles: `
    :host {
      display: block;
    }
  `,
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
