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
  CategoryTile,
  CategoryTitlePipe,
} from '@marketplace/entities/category/ui';
import { CategoryPlansStore } from '@marketplace/sourcing/category-plans/data-access';
import { CategoryPlanPageFacts } from '../category-plan-page-facts/category-plan-page-facts';
import { CategoryPlanPageStory } from '../category-plan-page-story/category-plan-page-story';

/** The market, the risks and what to do next. */
@Component({
  selector: 'sourcing-category-plan-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    CategoryHighlight,
    CategoryInspector,
    CategoryLabel,
    CategoryPlanPageFacts,
    CategoryPlanPageStory,
    CategoryTile,
    CategoryTitlePipe,
    Each,
    LoadFailure,
    LoadingState,
    NextSteps,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './category-plan-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class CategoryPlanPage {
  private readonly store = inject(CategoryPlansStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('sourcing.category-plans.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly category = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly steps = computed(() =>
    this.category.hasValue() &&
    this.permissions.can('sourcing.category-plans.manage')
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
        title: category ? categoryTitle(category) : 'Category plan',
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
