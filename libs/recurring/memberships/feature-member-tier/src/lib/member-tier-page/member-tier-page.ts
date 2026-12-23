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
import { MembershipsStore } from '@marketplace/recurring/memberships/data-access';
import { MemberTierPageFacts } from '../member-tier-page-facts/member-tier-page-facts';
import { MemberTierPageStory } from '../member-tier-page-story/member-tier-page-story';

/** Its benefits and who is in it. */
@Component({
  selector: 'recurring-member-tier-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    Each,
    LoadFailure,
    LoadingState,
    MemberTierPageFacts,
    MemberTierPageStory,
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
  templateUrl: './member-tier-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class MemberTierPage {
  private readonly store = inject(MembershipsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('recurring.memberships.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly plan = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly steps = computed(() =>
    this.plan.hasValue() && this.permissions.can('recurring.memberships.manage')
      ? this.store.steps(this.plan.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const plan = this.plan.hasValue() ? this.plan.value() : undefined;
      return {
        title: plan ? planTitle(plan) : 'Member tier',
        description: plan?.summary,
        isPrivate: true,
      };
    });
  }

  protected async move(status: PlanStatus): Promise<void> {
    const plan = this.plan.value();
    if (!plan) return;
    await this.moving.run(async () =>
      this.plan.set(await this.store.move(plan, status)),
    );
  }
  protected async save(changes: Partial<Plan>): Promise<void> {
    const plan = this.plan.value();
    if (!plan) return;
    await this.saving.run(async () =>
      this.plan.set(await this.store.change(plan.id, changes)),
    );
  }
}
