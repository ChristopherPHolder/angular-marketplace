import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import {
  Arrangement,
  Each,
  PageLayout,
  RecordHeading,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { CategoriesStore } from '@marketplace/discovery/categories/data-access';
import { Category, categoryTitle } from '@marketplace/entities/category/model';
import {
  CategoryHighlight,
  CategoryInspector,
  CategoryLabel,
  CategoryTile,
  CategoryTitlePipe,
} from '@marketplace/entities/category/ui';
import { CategoryPageStory } from '../category-page-story/category-page-story';

/** What belongs here, and what is close to it. */
@Component({
  selector: 'discovery-category-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    CategoryHighlight,
    CategoryInspector,
    CategoryLabel,
    CategoryPageStory,
    CategoryTile,
    CategoryTitlePipe,
    Each,
    LoadFailure,
    LoadingState,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './category-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class CategoryPage {
  private readonly store = inject(CategoriesStore);

  protected readonly saving = new Attempt();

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

  protected async save(changes: Partial<Category>): Promise<void> {
    const category = this.category.value();
    if (!category) return;
    await this.saving.run(async () =>
      this.category.set(await this.store.change(category.id, changes)),
    );
  }
}
