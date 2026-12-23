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
import { Category, categoryTitle } from '@marketplace/entities/category/model';
import {
  CategoryHighlight,
  CategoryInspector,
  CategoryLabel,
  CategoryTile,
  CategoryTitlePipe,
} from '@marketplace/entities/category/ui';
import { FeeEstimatorStore } from '@marketplace/seller-success/fee-estimator/data-access';
import { FeeSchedulePageStory } from '../fee-schedule-page-story/fee-schedule-page-story';

/** What is charged, and when. */
@Component({
  selector: 'seller-success-fee-schedule-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    CategoryHighlight,
    CategoryInspector,
    CategoryLabel,
    CategoryTile,
    CategoryTitlePipe,
    Each,
    FeeSchedulePageStory,
    LoadFailure,
    LoadingState,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './fee-schedule-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class FeeSchedulePage {
  private readonly store = inject(FeeEstimatorStore);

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
        title: category ? categoryTitle(category) : 'Fee schedule',
        description: category?.description,
        isPrivate: true,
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
