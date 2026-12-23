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
import { Plan, PlanStatus, planTitle } from '@marketplace/entities/plan/model';
import {
  PlanHighlight,
  PlanInspector,
  PlanLabel,
  PlanTile,
  PlanTitlePipe,
} from '@marketplace/entities/plan/ui';
import { InspectionPlansStore } from '@marketplace/quality/inspection-plans/data-access';
import { InspectionPlanPageFacts } from '../inspection-plan-page-facts/inspection-plan-page-facts';
import { InspectionPlanPageStory } from '../inspection-plan-page-story/inspection-plan-page-story';

/** Checks, limits and sample size. */
@Component({
  selector: 'quality-inspection-plan-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    Each,
    InspectionPlanPageFacts,
    InspectionPlanPageStory,
    LoadFailure,
    LoadingState,
    NextSteps,
    PageLayout,
    PlanHighlight,
    PlanInspector,
    PlanLabel,
    PlanTile,
    PlanTitlePipe,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './inspection-plan-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class InspectionPlanPage {
  private readonly store = inject(InspectionPlansStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('quality.inspection-plans.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly chosenPlan = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly steps = computed(() =>
    this.chosenPlan.hasValue() &&
    this.permissions.can('quality.inspection-plans.manage')
      ? this.store.steps(this.chosenPlan.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const chosenPlan = this.chosenPlan.hasValue()
        ? this.chosenPlan.value()
        : undefined;
      return {
        title: chosenPlan ? planTitle(chosenPlan) : 'Inspection plan',
        description: chosenPlan?.summary,
        isPrivate: true,
      };
    });
  }

  protected async move(status: PlanStatus): Promise<void> {
    const chosenPlan = this.chosenPlan.value();
    if (!chosenPlan) return;
    await this.moving.run(async () =>
      this.chosenPlan.set(await this.store.move(chosenPlan, status)),
    );
  }
  protected async save(changes: Partial<Plan>): Promise<void> {
    const chosenPlan = this.chosenPlan.value();
    if (!chosenPlan) return;
    await this.saving.run(async () =>
      this.chosenPlan.set(await this.store.change(chosenPlan.id, changes)),
    );
  }
}
