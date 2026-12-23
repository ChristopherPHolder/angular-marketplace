import { Component, computed, inject } from '@angular/core';
import { RevenuePlanningStore } from '@marketplace/commissions/revenue-planning/data-access';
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
import { RevenueScenarioPageFacts } from '../revenue-scenario-page-facts/revenue-scenario-page-facts';

/** One target, how close we are and why. */
@Component({
  selector: 'commissions-revenue-scenario-page',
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
    RevenueScenarioPageFacts,
    Slot,
    TextPipe,
  ],
  templateUrl: './revenue-scenario-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class RevenueScenarioPage {
  private readonly store = inject(RevenuePlanningStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('commissions.revenue-planning.manage'),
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
    this.permissions.can('commissions.revenue-planning.manage')
      ? this.store.steps(this.goal.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const goal = this.goal.hasValue() ? this.goal.value() : undefined;
      return {
        title: goal ? goalTitle(goal) : 'Revenue scenario',
        description: 'One target, how close we are and why.',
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
