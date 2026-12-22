import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Meter } from '@marketplace/design-system/meter';
import {
  ConditionSummaryLevel,
  ConditionSummaryOptions,
} from '../condition-summary-options';
import { ConditionSummaryStanding } from '../condition-summary-standing';

/** The level in a word, with a small bar beside it. */
@Component({
  selector: 'listing-condition-summary-compact',
  imports: [Meter, TextPipe],
  template: `<div class="line">
    <strong>{{ standing().name | text }}</strong>
    <ds-meter
      [hideText]="true"
      [label]="options().title | text"
      [value]="standing().level + 1"
      [max]="levels().length"
      [parts]="levels().length"
      [valueText]="standing().name | text"
    />
  </div>`,
  styles: `
    .line {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: calc(var(--space) * 3);
    }
    ds-meter {
      flex: 1 1 6rem;
      max-inline-size: 14rem;
    }
  `,
})
export class ConditionSummaryCompact {
  readonly options = input.required<ConditionSummaryOptions>();
  readonly standing = input.required<ConditionSummaryStanding>();
  readonly levels = input.required<readonly ConditionSummaryLevel[]>();
}
