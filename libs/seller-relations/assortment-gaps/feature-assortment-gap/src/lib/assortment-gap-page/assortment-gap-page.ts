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
import { AssortmentGapsStore } from '@marketplace/seller-relations/assortment-gaps/data-access';
import { AssortmentGapPageFacts } from '../assortment-gap-page-facts/assortment-gap-page-facts';
import { AssortmentGapPageStory } from '../assortment-gap-page-story/assortment-gap-page-story';

/** Unmet demand in one category, and who could fill it. */
@Component({
  selector: 'seller-relations-assortment-gap-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    AssortmentGapPageFacts,
    AssortmentGapPageStory,
    CategoryHighlight,
    CategoryInspector,
    CategoryLabel,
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
  templateUrl: './assortment-gap-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class AssortmentGapPage {
  private readonly store = inject(AssortmentGapsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('seller-relations.assortment-gaps.manage'),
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
    this.permissions.can('seller-relations.assortment-gaps.manage')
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
        title: category ? categoryTitle(category) : 'Assortment gap',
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
