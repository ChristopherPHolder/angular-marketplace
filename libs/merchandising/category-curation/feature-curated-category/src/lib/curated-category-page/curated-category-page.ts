import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageLayout, RecordHeading, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { Permissions } from '@marketplace/core/permissions/util';
import { NextSteps } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  Category,
  CategoryStatus,
  categoryTitle,
} from '@marketplace/entities/category/model';
import {
  CategoryHighlight,
  CategoryInspector,
  CategoryLabel,
  CategoryTitlePipe,
} from '@marketplace/entities/category/ui';
import { ListingCollection } from '@marketplace/entities/listing/ui';
import { CategoryCurationStore } from '@marketplace/merchandising/category-curation/data-access';
import { CuratedCategoryPageFacts } from '../curated-category-page-facts/curated-category-page-facts';
import { CuratedCategoryPageStory } from '../curated-category-page-story/curated-category-page-story';

/** What is pinned, what is buried, and what the numbers say. */
@Component({
  selector: 'merchandising-curated-category-page',
  imports: [
    ActionsMenu,
    Alert,
    CategoryHighlight,
    CategoryInspector,
    CategoryLabel,
    CategoryTitlePipe,
    CuratedCategoryPageFacts,
    CuratedCategoryPageStory,
    ListingCollection,
    LoadFailure,
    LoadingState,
    NextSteps,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './curated-category-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class CuratedCategoryPage {
  private readonly store = inject(CategoryCurationStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('merchandising.category-curation.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly category = this.store.one(this.id);
  private readonly around = this.store.listings(() => ({ pageSize: 4 }));
  protected readonly others = computed(() =>
    this.around.hasValue() ? this.around.value().items : [],
  );

  protected readonly steps = computed(() =>
    this.category.hasValue() &&
    this.permissions.can('merchandising.category-curation.manage')
      ? this.store.steps(this.category.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const category = this.category.hasValue()
        ? this.category.value()
        : undefined;
      return {
        title: category ? categoryTitle(category) : 'Curated category',
        description: category?.description,
        isPrivate: true,
      };
    });
  }

  protected async move(status: CategoryStatus): Promise<void> {
    const category = this.category.value();
    if (!category) return;
    await this.moving.run(async () =>
      this.category.set(await this.store.move(category, status)),
    );
  }
  protected async save(changes: Partial<Category>): Promise<void> {
    const category = this.category.value();
    if (!category) return;
    await this.saving.run(async () =>
      this.category.set(await this.store.change(category.id, changes)),
    );
  }
}
