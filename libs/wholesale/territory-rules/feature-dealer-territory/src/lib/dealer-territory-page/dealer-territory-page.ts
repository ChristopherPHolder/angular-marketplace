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
import {
  BusinessRule,
  BusinessRuleStatus,
  businessRuleTitle,
} from '@marketplace/entities/business-rule/model';
import {
  BusinessRuleHighlight,
  BusinessRuleInspector,
  BusinessRuleLabel,
  BusinessRuleTile,
  BusinessRuleTitlePipe,
} from '@marketplace/entities/business-rule/ui';
import { TerritoryRulesStore } from '@marketplace/wholesale/territory-rules/data-access';
import { DealerTerritoryPageFacts } from '../dealer-territory-page-facts/dealer-territory-page-facts';
import { DealerTerritoryPageStory } from '../dealer-territory-page-story/dealer-territory-page-story';

/** The borders, the dealer and when the promise ends. */
@Component({
  selector: 'wholesale-dealer-territory-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    BusinessRuleHighlight,
    BusinessRuleInspector,
    BusinessRuleLabel,
    BusinessRuleTile,
    BusinessRuleTitlePipe,
    DealerTerritoryPageFacts,
    DealerTerritoryPageStory,
    Each,
    LoadFailure,
    LoadingState,
    NextSteps,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './dealer-territory-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class DealerTerritoryPage {
  private readonly store = inject(TerritoryRulesStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('wholesale.territory-rules.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly businessRule = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly steps = computed(() =>
    this.businessRule.hasValue() &&
    this.permissions.can('wholesale.territory-rules.manage')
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
          : 'Dealer territory',
        description: 'The borders, the dealer and when the promise ends.',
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
