import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { BreakdownPart } from '@marketplace/core/reporting/util';
import { Card } from '@marketplace/design-system/card';

/** The same by listing, with what changed. */
@Component({
  selector: 'insights-revenue-by-listing-page-related-section',
  imports: [BreakdownTable, Card, TextPipe],
  template: `<ds-card>
    <h2>{{ 'Revenue by listing' | text }}</h2>
    <core-breakdown-table
      [label]="'Revenue by listing' | text"
      [partLabel]="'Listing' | text"
      [valueLabel]="'Revenue' | text"
      [parts]="parts()"
      [format]="format()"
    />
  </ds-card> `,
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
export class RevenueByListingPageRelatedSection {
  readonly parts = input.required<readonly BreakdownPart[]>();
  readonly format = input<Intl.NumberFormatOptions>({});
}
