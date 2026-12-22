import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { ConditionSummaryLevel } from '../condition-summary-options';
import { ConditionSummaryStanding } from '../condition-summary-standing';

/** Steps that rise, filled up to where this one is. */
@Component({
  selector: 'listing-condition-summary-steps',
  imports: [TextPipe],
  template: `<div
      class="stairs"
      role="img"
      [attr.aria-label]="standing().name | text"
    >
      @for (level of levels(); track level.name) {
        <span
          [class.reached]="$index <= standing().level"
          [style.block-size.%]="(($index + 1) / levels().length) * 100"
        ></span>
      }
    </div>
    <p>
      <strong>{{ standing().name | text }}</strong> {{ standing().text | text }}
    </p>`,
  styles: `
    .stairs {
      display: flex;
      align-items: end;
      gap: calc(var(--space) * 1);
      block-size: 5rem;
      max-inline-size: 18rem;
    }
    .stairs span {
      flex: 1;
      border-radius: calc(var(--radius) / 2) calc(var(--radius) / 2) 0 0;
      background: var(--color-border);
    }
    .reached {
      background: var(--color-primary);
    }
    p {
      margin: calc(var(--space) * 3) 0 0;
    }
  `,
})
export class ConditionSummarySteps {
  readonly standing = input.required<ConditionSummaryStanding>();
  readonly levels = input.required<readonly ConditionSummaryLevel[]>();
}
