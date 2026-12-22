import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { BreakdownPart } from '@marketplace/core/reporting/util';
import { Alert } from '@marketplace/design-system/alert';
import { Card } from '@marketplace/design-system/card';

/** The same by step, with what changed. */
@Component({
  selector: 'insights-drop-off-page-related-section',
  imports: [Alert, BreakdownTable, Card, TextPipe],
  template: `<ds-card>
      <h2>{{ 'Orders by step' | text }}</h2>
      <core-breakdown-table
        [label]="'Orders by step' | text"
        [partLabel]="'Step' | text"
        [valueLabel]="'Orders' | text"
        [parts]="parts()"
        [format]="format()"
      />
    </ds-card>
    <ds-alert>
      <strong>{{ 'At the price' | text }}</strong>
      {{
        'Say what sending costs in the listing itself. Every second buyer who leaves here had just seen it for the first time.'
          | text
      }}
    </ds-alert>`,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 4);
      margin-block-start: calc(var(--space) * 6);
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font-family: var(--font-heading);
      font-size: 1.125rem;
    }
  `,
})
export class DropOffPageRelatedSection {
  readonly parts = input.required<readonly BreakdownPart[]>();
  readonly format = input<Intl.NumberFormatOptions>({});
}
