import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingHighlight } from '@marketplace/entities/listing/ui';

/** What there is to know about this listing. */
@Component({
  selector: 'listing-condition-report-page-main-section',
  imports: [ListingHighlight, TextPipe],
  template: `<entity-listing-highlight [listing]="listing()" />
    @if (listing().description; as description) {
      <section>
        <h2>{{ 'Description' | text }}</h2>
        <p>{{ description }}</p>
      </section>
    } `,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 6);
    }
    h2 {
      margin: 0 0 calc(var(--space) * 2);
      font-family: var(--font-heading);
      font-size: 1.25rem;
    }
    p {
      max-inline-size: 68ch;
      margin: 0;
      line-height: 1.6;
      white-space: pre-line;
    }
  `,
})
export class ConditionReportPageMainSection {
  readonly listing = input.required<Listing>();
}
