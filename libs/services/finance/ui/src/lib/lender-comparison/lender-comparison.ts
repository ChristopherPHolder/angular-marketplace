import { Component, input, model } from '@angular/core';
import { AmountPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Radio, RadioOption } from '@marketplace/design-system/radio';
import { LoanExample } from '@marketplace/services/finance/util';

/** Banks next to each other, the cheapest first, to choose one of them. */
@Component({
  selector: 'services-lender-comparison',
  imports: [AmountPipe, Badge, EmptyState, Radio, RadioOption, TextPipe],
  template: `
    @if (examples().length) {
      <ds-radio
        [label]="'Who lends you the money' | text"
        appearance="card"
        [(value)]="lender"
      >
        @for (example of examples(); track example.lender.name) {
          <ds-radio-option
            [value]="example.lender.name"
            [description]="example.lender.note | text"
          >
            {{ example.lender.name }}
            @if ($first && examples().length > 1) {
              <ds-badge tone="success" size="small">{{
                'Costs the least' | text
              }}</ds-badge>
            }
            <span slot="end" class="numbers">
              <strong>{{ example.monthly | amount: 'money' }}</strong>
              <small>{{
                '{interest} a year'
                  | text: { interest: example.effectiveInterest | amount: '%' }
              }}</small>
            </span>
          </ds-radio-option>
        }
      </ds-radio>
    } @else {
      <ds-empty-state
        icon="wallet"
        [level]="3"
        [heading]="'Nobody lends this much for that long' | text"
      >
        {{ 'Try another number of months, or pay more yourself.' | text }}
      </ds-empty-state>
    }
  `,
  styles: `
    .numbers {
      display: grid;
      justify-items: end;
      font-variant-numeric: tabular-nums;
    }

    small {
      color: var(--color-text-muted);
      font-size: 0.8125rem;
      font-weight: 400;
    }
  `,
})
export class LenderComparison {
  readonly examples = input.required<readonly LoanExample[]>();
  /** The name of who was chosen. */
  readonly lender = model('');
}
