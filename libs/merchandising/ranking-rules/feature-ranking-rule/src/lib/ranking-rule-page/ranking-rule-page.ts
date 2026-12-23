import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageLayout, RecordHeading, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { Permissions } from '@marketplace/core/permissions/util';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  BusinessRule,
  businessRuleTitle,
} from '@marketplace/entities/business-rule/model';
import {
  BusinessRuleHighlight,
  BusinessRuleInspector,
  BusinessRuleLabel,
  BusinessRuleTitlePipe,
} from '@marketplace/entities/business-rule/ui';
import { ListingCollection } from '@marketplace/entities/listing/ui';
import { RankingRulesStore } from '@marketplace/merchandising/ranking-rules/data-access';
import { RankingRulePageFacts } from '../ranking-rule-page-facts/ranking-rule-page-facts';
import { RankingRulePageStory } from '../ranking-rule-page-story/ranking-rule-page-story';

/** What it lifts, by how much, and since when. */
@Component({
  selector: 'merchandising-ranking-rule-page',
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
    PageLayout,
    RankingRulePageFacts,
    RankingRulePageStory,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './ranking-rule-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class RankingRulePage {
  private readonly store = inject(RankingRulesStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('merchandising.ranking-rules.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly businessRule = this.store.one(this.id);
  private readonly around = this.store.listings(() => ({ pageSize: 4 }));
  protected readonly others = computed(() =>
    this.around.hasValue() ? this.around.value().items : [],
  );

  constructor() {
    describePage(() => {
      const businessRule = this.businessRule.hasValue()
        ? this.businessRule.value()
        : undefined;
      return {
        title: businessRule ? businessRuleTitle(businessRule) : 'Ranking rule',
        description: 'What it lifts, by how much, and since when.',
        isPrivate: true,
      };
    });
  }

  protected async save(changes: Partial<BusinessRule>): Promise<void> {
    const businessRule = this.businessRule.value();
    if (!businessRule) return;
    await this.saving.run(async () =>
      this.businessRule.set(await this.store.change(businessRule.id, changes)),
    );
  }
}
