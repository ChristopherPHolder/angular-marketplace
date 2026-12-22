import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { PageLayout, Slot } from '@marketplace/core/layout/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import { CategoriesStore } from '@marketplace/discovery/categories/data-access';
import { categoryTitle } from '@marketplace/entities/category/model';
import { CategoryPageHeader } from '../category-page-header/category-page-header';
import { CategoryPageMainSection } from '../category-page-main-section/category-page-main-section';
import { CategoryPageRelatedSection } from '../category-page-related-section/category-page-related-section';
import { CategoryPageSkeleton } from '../category-page-skeleton/category-page-skeleton';
import { CategoryPageSummary } from '../category-page-summary/category-page-summary';

/** What belongs here, and what is close to it. */
@Component({
  selector: 'discovery-category-page',
  imports: [
    ActionsMenu,
    CategoryPageHeader,
    CategoryPageMainSection,
    CategoryPageRelatedSection,
    CategoryPageSkeleton,
    CategoryPageSummary,
    LoadFailure,
    PageLayout,
    Slot,
  ],
  templateUrl: './category-page.html',
  styles: `
    .columns {
      display: grid;
      gap: calc(var(--space) * 8);
      margin-block: calc(var(--space) * 6);
    }
    .columns > div {
      display: grid;
      align-content: start;
      gap: calc(var(--space) * 8);
      min-inline-size: 0;
    }
    @media (width >= 60rem) {
      .columns {
        grid-template-columns: minmax(0, 1fr) 22rem;
      }
      aside {
        position: sticky;
        inset-block-start: calc(var(--space) * 4);
        align-self: start;
      }
    }
  `,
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
