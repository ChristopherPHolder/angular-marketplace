import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { PageLayout, Slot } from '@marketplace/core/layout/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import { CategoriesStore } from '@marketplace/discovery/categories/data-access';
import { categoryTitle } from '@marketplace/entities/category/model';
import { CategoryPageHeading } from '../category-page-heading/category-page-heading';
import { CategoryPageRelated } from '../category-page-related/category-page-related';
import { CategoryPageSkeleton } from '../category-page-skeleton/category-page-skeleton';
import { CategoryPageStory } from '../category-page-story/category-page-story';

/** What belongs here, and what is close to it. */
@Component({
  selector: 'discovery-category-page',
  imports: [
    ActionsMenu,
    CategoryPageHeading,
    CategoryPageRelated,
    CategoryPageSkeleton,
    CategoryPageStory,
    LoadFailure,
    PageLayout,
    Slot,
  ],
  templateUrl: './category-page.html',
})
export class CategoryPage {
  private readonly store = inject(CategoriesStore);

  protected readonly id = injectRouteId();
  protected readonly category = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  constructor() {
    describePage(() => {
      const category = this.category.hasValue()
        ? this.category.value()
        : undefined;
      return {
        title: category ? categoryTitle(category) : 'Category',
        description: category?.description,
        image: category?.picture?.src,
      };
    });
  }
}
