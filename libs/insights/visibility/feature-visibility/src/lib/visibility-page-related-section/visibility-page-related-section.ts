import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { BreakdownPart } from '@marketplace/core/reporting/util';
import { Alert } from '@marketplace/design-system/alert';
import { Card } from '@marketplace/design-system/card';

/** The same by place, with what changed. */
@Component({
  selector: 'insights-visibility-page-related-section',
  imports: [Alert, BreakdownTable, Card, TextPipe],
  template: `<ds-card>
      <h2>{{ 'Times shown by place' | text }}</h2>
      <core-breakdown-table
        [label]="'Times shown by place' | text"
        [partLabel]="'Place' | text"
        [valueLabel]="'Times shown' | text"
        [parts]="parts()"
        [format]="format()"
      />
    </ds-card>
    <ds-alert>
      <strong>{{ 'To be seen more' | text }}</strong>
      {{
        'Fill in every detail buyers filter by. A listing without a size is left out of every search for a size.'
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
export class VisibilityPageRelatedSection {
  readonly parts = input.required<readonly BreakdownPart[]>();
  readonly format = input<Intl.NumberFormatOptions>({});
}
