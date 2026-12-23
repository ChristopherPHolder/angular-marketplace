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
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Goal, goalTitle } from '@marketplace/entities/goal/model';
import {
  GoalHighlight,
  GoalInspector,
  GoalLabel,
  GoalTile,
  GoalTitlePipe,
} from '@marketplace/entities/goal/ui';
import { QuotasStore } from '@marketplace/quoting/quotas/data-access';
import { SalesQuotaPageFacts } from '../sales-quota-page-facts/sales-quota-page-facts';

/** The target, the period and the progress. */
@Component({
  selector: 'quoting-sales-quota-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    Each,
    GoalHighlight,
    GoalInspector,
    GoalLabel,
    GoalTile,
    GoalTitlePipe,
    LoadFailure,
    LoadingState,
    PageLayout,
    RecordHeading,
    SalesQuotaPageFacts,
    Slot,
    TextPipe,
  ],
  templateUrl: './sales-quota-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class SalesQuotaPage {
  private readonly store = inject(QuotasStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('quoting.quotas.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly goal = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  constructor() {
    describePage(() => {
      const goal = this.goal.hasValue() ? this.goal.value() : undefined;
      return {
        title: goal ? goalTitle(goal) : 'Sales quota',
        description: 'The target, the period and the progress.',
        isPrivate: true,
      };
    });
  }

  protected async save(changes: Partial<Goal>): Promise<void> {
    const goal = this.goal.value();
    if (!goal) return;
    await this.saving.run(async () =>
      this.goal.set(await this.store.change(goal.id, changes)),
    );
  }
}
