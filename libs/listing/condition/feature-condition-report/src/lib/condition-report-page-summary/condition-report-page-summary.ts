import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Card } from '@marketplace/design-system/card';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingSummary } from '@marketplace/entities/listing/ui';

/** The facts, beside the page or below it where there is little room. */
@Component({
  selector: 'listing-condition-report-page-summary',
  imports: [Card, ListingSummary, MarketLink, TextPipe],
  template: `<ds-card>
    <h2>{{ 'At a glance' | text }}</h2>
    <entity-listing-summary [listing]="listing()" />
    <ul>
      <li>
        <a [coreMarketLink]="'listing/sellers/' + listing().sellerId">{{
          listing().sellerName
        }}</a>
      </li>
      <li>
        <a
          [coreMarketLink]="
            'discovery/categories/category/' + listing().categoryId
          "
          >{{ listing().categoryName }}</a
        >
      </li>
    </ul>
  </ds-card>`,
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 3);
      font-family: var(--font-heading);
      font-size: 1.125rem;
    }
    ul {
      display: grid;
      gap: calc(var(--space) * 2);
      margin: calc(var(--space) * 4) 0 0;
      padding: 0;
      list-style: none;
    }
  `,
})
export class ConditionReportPageSummary {
  readonly listing = input.required<Listing>();
}
