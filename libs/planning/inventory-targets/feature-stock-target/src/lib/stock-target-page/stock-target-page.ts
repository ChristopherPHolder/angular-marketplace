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
import { Goal, GoalStatus, goalTitle } from '@marketplace/entities/goal/model';
import {
  GoalHighlight,
  GoalInspector,
  GoalLabel,
  GoalTile,
  GoalTitlePipe,
} from '@marketplace/entities/goal/ui';
import { InventoryTargetsStore } from '@marketplace/planning/inventory-targets/data-access';
import { StockTargetPageFacts } from '../stock-target-page-facts/stock-target-page-facts';

/** The level wanted, and the level there is. */
@Component({
  selector: 'planning-stock-target-page',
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
    NextSteps,
    PageLayout,
    RecordHeading,
    Slot,
    StockTargetPageFacts,
    TextPipe,
  ],
  templateUrl: './stock-target-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class StockTargetPage {
  private readonly store = inject(InventoryTargetsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('planning.inventory-targets.manage'),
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

  protected readonly steps = computed(() =>
    this.goal.hasValue() &&
    this.permissions.can('planning.inventory-targets.manage')
      ? this.store.steps(this.goal.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const goal = this.goal.hasValue() ? this.goal.value() : undefined;
      return {
        title: goal ? goalTitle(goal) : 'Stock target',
        description: 'The level wanted, and the level there is.',
        isPrivate: true,
      };
    });
  }

  protected async move(status: GoalStatus): Promise<void> {
    const goal = this.goal.value();
    if (!goal) return;
    await this.moving.run(async () =>
      this.goal.set(await this.store.move(goal, status)),
    );
  }
  protected async save(changes: Partial<Goal>): Promise<void> {
    const goal = this.goal.value();
    if (!goal) return;
    await this.saving.run(async () =>
      this.goal.set(await this.store.change(goal.id, changes)),
    );
  }
}
