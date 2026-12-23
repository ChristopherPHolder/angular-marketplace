import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageLayout, RecordHeading, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { Permissions } from '@marketplace/core/permissions/util';
import { NextSteps } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  BusinessRule,
  BusinessRuleStatus,
  businessRuleTitle,
} from '@marketplace/entities/business-rule/model';
import {
  BusinessRuleHighlight,
  BusinessRuleInspector,
  BusinessRuleLabel,
  BusinessRuleTitlePipe,
} from '@marketplace/entities/business-rule/ui';
import { ListingCollection } from '@marketplace/entities/listing/ui';
import { RecommendationModelsStore } from '@marketplace/personalization/recommendation-models/data-access';
import { RecommendationStrategyPageFacts } from '../recommendation-strategy-page-facts/recommendation-strategy-page-facts';
import { RecommendationStrategyPageStory } from '../recommendation-strategy-page-story/recommendation-strategy-page-story';

/** What one strategy picks and boosts. */
@Component({
  selector: 'personalization-recommendation-strategy-page',
  imports: [
    ActionsMenu,
    Alert,
    BusinessRuleHighlight,
    BusinessRuleInspector,
    BusinessRuleLabel,
    BusinessRuleTitlePipe,
    ListingCollection,
    LoadFailure,
    LoadingState,
    NextSteps,
    PageLayout,
    RecommendationStrategyPageFacts,
    RecommendationStrategyPageStory,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './recommendation-strategy-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class RecommendationStrategyPage {
  private readonly store = inject(RecommendationModelsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('personalization.recommendation-models.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly businessRule = this.store.one(this.id);
  private readonly around = this.store.listings(() => ({ pageSize: 4 }));
  protected readonly others = computed(() =>
    this.around.hasValue() ? this.around.value().items : [],
  );

  protected readonly steps = computed(() =>
    this.businessRule.hasValue() &&
    this.permissions.can('personalization.recommendation-models.manage')
      ? this.store.steps(this.businessRule.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const businessRule = this.businessRule.hasValue()
        ? this.businessRule.value()
        : undefined;
      return {
        title: businessRule
          ? businessRuleTitle(businessRule)
          : 'Recommendation strategy',
        description: 'What one strategy picks and boosts.',
        isPrivate: true,
      };
    });
  }

  protected async move(status: BusinessRuleStatus): Promise<void> {
    const businessRule = this.businessRule.value();
    if (!businessRule) return;
    await this.moving.run(async () =>
      this.businessRule.set(await this.store.move(businessRule, status)),
    );
  }
  protected async save(changes: Partial<BusinessRule>): Promise<void> {
    const businessRule = this.businessRule.value();
    if (!businessRule) return;
    await this.saving.run(async () =>
      this.businessRule.set(await this.store.change(businessRule.id, changes)),
    );
  }
}
