import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingHeader } from '@marketplace/entities/listing/ui';

/** What it is, with what can be done about it beside it. */
@Component({
  selector: 'listing-condition-report-page-header',
  imports: [ListingHeader, TextPipe],
  template: `<p class="back">{{ 'Condition report' | text }}</p>
    <div class="top">
      <entity-listing-header [listing]="listing()" />
      <div class="actions"><ng-content /></div>
    </div>`,
  styles: `
    .back {
      display: inline-flex;
      align-items: center;
      gap: calc(var(--space) * 2);
      margin: 0 0 calc(var(--space) * 4);
      color: var(--color-text-muted);
      font-size: 0.875rem;
    }
    .top,
    .actions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: calc(var(--space) * 3);
    }
    .top {
      justify-content: space-between;
    }
  `,
})
export class ConditionReportPageHeader {
  readonly listing = input.required<Listing>();
}
