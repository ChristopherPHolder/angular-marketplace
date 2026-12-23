import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { BusinessRule } from '@marketplace/entities/business-rule/model';
import { BusinessRuleTitlePipe } from '@marketplace/entities/business-rule/ui';

/** Tells one of the rules from the others. */
@Component({
  selector: 'personalization-recommendation-strategies-page-item',
  imports: [BusinessRuleTitlePipe, Icon, MarketLink],
  template: `<span class="mark"><ds-icon name="workflow" [size]="20" /></span>
    <div>
      <a
        class="title"
        [coreMarketLink]="
          'personalization/recommendation-models/recommendation-strategy/' +
          businessRule().id
        "
        >{{ businessRule() | businessRuleTitle }}</a
      >
      <small>
        <span>{{ businessRule().ownerName }}</span>
      </small>
    </div>`,
  styles: `
    :host {
      display: grid;
      grid-template-columns: auto 1fr;
      align-items: start;
      gap: calc(var(--space) * 3);
      text-align: start;
    }
    .mark {
      inline-size: 3rem;
      aspect-ratio: 1;
      border-radius: var(--radius);
      overflow: hidden;
    }
    .mark {
      display: grid;
      place-content: center;
      background: color-mix(in srgb, var(--color-primary) 12%, transparent);
      color: var(--color-primary);
    }
    .title {
      color: inherit;
      font-weight: 600;
    }
    small {
      display: flex;
      flex-wrap: wrap;
      column-gap: calc(var(--space) * 3);
      color: var(--color-text-muted);
    }
    small a {
      color: inherit;
    }
  `,
})
export class RecommendationStrategiesPageItem {
  readonly businessRule = input.required<BusinessRule>();
}
