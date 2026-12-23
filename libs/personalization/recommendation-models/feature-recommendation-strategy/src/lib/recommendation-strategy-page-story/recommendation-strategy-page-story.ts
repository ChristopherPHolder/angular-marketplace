import { Component, input } from '@angular/core';
import { StatusWay } from '@marketplace/core/processes/ui';
import {
  BUSINESS_RULE_STATUSES,
  BusinessRule,
  BusinessRuleStatus,
} from '@marketplace/entities/business-rule/model';

const WAY: readonly BusinessRuleStatus[] = ['draft', 'testing', 'live'];

/** What there is to know about this rule. */
@Component({
  selector: 'personalization-recommendation-strategy-page-story',
  imports: [StatusWay],
  template: `<core-status-way
    [status]="businessRule().status"
    [statuses]="statuses"
    [way]="way"
  /> `,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 6);
    }
  `,
})
export class RecommendationStrategyPageStory {
  readonly businessRule = input.required<BusinessRule>();

  protected readonly statuses = BUSINESS_RULE_STATUSES;
  protected readonly way = WAY;
}
