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
import { Moment, Moments, NextSteps } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  Budget,
  BudgetStatus,
  budgetTitle,
} from '@marketplace/entities/budget/model';
import {
  BudgetHighlight,
  BudgetInspector,
  BudgetLabel,
  BudgetTile,
  BudgetTitlePipe,
} from '@marketplace/entities/budget/ui';
import { ProjectBudgetsStore } from '@marketplace/projects/project-budgets/data-access';
import { ProjectBudgetPageFacts } from '../project-budget-page-facts/project-budget-page-facts';

/** Planned, spent and still to come. */
@Component({
  selector: 'projects-project-budget-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    BudgetHighlight,
    BudgetInspector,
    BudgetLabel,
    BudgetTile,
    BudgetTitlePipe,
    Each,
    LoadFailure,
    LoadingState,
    Moments,
    NextSteps,
    PageLayout,
    ProjectBudgetPageFacts,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './project-budget-page.html',
  styles: `
    section {
      margin-block-start: calc(var(--space) * 8);
    }
    section:first-child {
      margin-block-start: 0;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class ProjectBudgetPage {
  private readonly store = inject(ProjectBudgetsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('projects.project-budgets.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly budget = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly moments = computed((): readonly Moment[] => {
    const budget = this.budget.hasValue() ? this.budget.value() : undefined;
    return [
      { label: 'From', at: budget?.startsAt },
      { label: 'Until', at: budget?.endsAt },
    ];
  });
  protected readonly steps = computed(() =>
    this.budget.hasValue() &&
    this.permissions.can('projects.project-budgets.manage')
      ? this.store.steps(this.budget.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const budget = this.budget.hasValue() ? this.budget.value() : undefined;
      return {
        title: budget ? budgetTitle(budget) : 'Project budget',
        description: 'Planned, spent and still to come.',
        isPrivate: true,
      };
    });
  }

  protected async move(status: BudgetStatus): Promise<void> {
    const budget = this.budget.value();
    if (!budget) return;
    await this.moving.run(async () =>
      this.budget.set(await this.store.move(budget, status)),
    );
  }
  protected async save(changes: Partial<Budget>): Promise<void> {
    const budget = this.budget.value();
    if (!budget) return;
    await this.saving.run(async () =>
      this.budget.set(await this.store.change(budget.id, changes)),
    );
  }
}
