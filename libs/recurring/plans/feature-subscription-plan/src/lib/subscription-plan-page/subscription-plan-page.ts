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
import { Plan, planTitle } from '@marketplace/entities/plan/model';
import {
  PlanHighlight,
  PlanInspector,
  PlanLabel,
  PlanTile,
  PlanTitlePipe,
} from '@marketplace/entities/plan/ui';
import { PlansStore } from '@marketplace/recurring/plans/data-access';
import { SubscriptionPlanPageFacts } from '../subscription-plan-page-facts/subscription-plan-page-facts';
import { SubscriptionPlanPageStory } from '../subscription-plan-page-story/subscription-plan-page-story';

/** What is included and how it is billed. */
@Component({
  selector: 'recurring-subscription-plan-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    Each,
    LoadFailure,
    LoadingState,
    PageLayout,
    PlanHighlight,
    PlanInspector,
    PlanLabel,
    PlanTile,
    PlanTitlePipe,
    RecordHeading,
    Slot,
    SubscriptionPlanPageFacts,
    SubscriptionPlanPageStory,
    TextPipe,
  ],
  templateUrl: './subscription-plan-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class SubscriptionPlanPage {
  private readonly store = inject(PlansStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('recurring.plans.manage'),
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

  constructor() {
    describePage(() => {
      const chosenPlan = this.chosenPlan.hasValue()
        ? this.chosenPlan.value()
        : undefined;
      return {
        title: chosenPlan ? planTitle(chosenPlan) : 'Subscription plan',
        description: chosenPlan?.summary,
        isPrivate: true,
      };
    });
  }

  protected async save(changes: Partial<Plan>): Promise<void> {
    const chosenPlan = this.chosenPlan.value();
    if (!chosenPlan) return;
    await this.saving.run(async () =>
      this.chosenPlan.set(await this.store.change(chosenPlan.id, changes)),
    );
  }
}
