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
import { LowImpactDeliveryStore } from '@marketplace/sustainability/low-impact-delivery/data-access';
import { GreenDeliveryOptionPageFacts } from '../green-delivery-option-page-facts/green-delivery-option-page-facts';
import { GreenDeliveryOptionPageStory } from '../green-delivery-option-page-story/green-delivery-option-page-story';

/** Who sees it and on what conditions. */
@Component({
  selector: 'sustainability-green-delivery-option-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    BusinessRuleHighlight,
    BusinessRuleInspector,
    BusinessRuleLabel,
    BusinessRuleTile,
    BusinessRuleTitlePipe,
    Each,
    GreenDeliveryOptionPageFacts,
    GreenDeliveryOptionPageStory,
    LoadFailure,
    LoadingState,
    NextSteps,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './green-delivery-option-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class GreenDeliveryOptionPage {
  private readonly store = inject(LowImpactDeliveryStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('sustainability.low-impact-delivery.manage'),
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
    this.permissions.can('sustainability.low-impact-delivery.manage')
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
          : 'Green delivery option',
        description: 'Who sees it and on what conditions.',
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
