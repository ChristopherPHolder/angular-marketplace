import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Card } from '@marketplace/design-system/card';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingSummary } from '@marketplace/entities/listing/ui';

/** The facts, beside the page or below it where there is little room. */
@Component({
  selector: 'listing-condition-report-page-summary',
  imports: [Card, ListingSummary, TextPipe],
  template: `<ds-card>
    <h2>{{ 'At a glance' | text }}</h2>
    <entity-listing-summary [listing]="listing()" />
  </ds-card>`,
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 3);
      font-family: var(--font-heading);
      font-size: 1.125rem;
    }
  `,
})
export class ConditionReportPageSummary {
  readonly listing = input.required<Listing>();
}
