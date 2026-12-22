import { Component, input } from '@angular/core';
import { Gauge } from '@marketplace/core/charts/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import {
  ConditionSummaryLevel,
  ConditionSummaryOptions,
} from '../condition-summary-options';
import { ConditionSummaryStanding } from '../condition-summary-standing';

/** A needle on a half circle, as in a car. */
@Component({
  selector: 'listing-condition-summary-dial',
  imports: [Gauge, TextPipe],
  template: `<core-gauge
      [label]="options().title | text"
      [height]="180"
      [value]="standing().level + 1"
      [max]="levels().length"
    />
    <p>
      <strong>{{ standing().name | text }}</strong
      ><span>{{ standing().text | text }}</span>
    </p>`,
  styles: `
    :host {
      display: block;
      max-inline-size: 24rem;
      margin-inline: auto;
      text-align: center;
    }
    p {
      display: grid;
      margin: 0;
    }
    strong {
      font: 600 1.25rem var(--font-heading);
    }
    span {
      color: var(--color-text-muted);
    }
  `,
})
export class ConditionSummaryDial {
  readonly options = input.required<ConditionSummaryOptions>();
  readonly standing = input.required<ConditionSummaryStanding>();
  readonly levels = input.required<readonly ConditionSummaryLevel[]>();
}
