import { Component, input } from '@angular/core';
import { Icon } from '@marketplace/design-system/icon';
import { BusinessRule } from '@marketplace/entities/business-rule/model';
import { BusinessRuleTitlePipe } from '@marketplace/entities/business-rule/ui';

/** Tells one of the rules from the others. */
@Component({
  selector: 'rules-engine-rule-templates-page-item',
  imports: [BusinessRuleTitlePipe, Icon],
  template: `<span class="mark"><ds-icon name="workflow" [size]="20" /></span>
    <div>
      <strong>{{ businessRule() | businessRuleTitle }}</strong>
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
    strong {
      color: inherit;
      font-weight: 600;
    }
    small {
      display: flex;
      flex-wrap: wrap;
      column-gap: calc(var(--space) * 3);
      color: var(--color-text-muted);
    }
  `,
})
export class RuleTemplatesPageItem {
  readonly businessRule = input.required<BusinessRule>();
}
