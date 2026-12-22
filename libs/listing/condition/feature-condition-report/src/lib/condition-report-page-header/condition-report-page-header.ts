import { Component, input } from '@angular/core';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingHeader } from '@marketplace/entities/listing/ui';

/** What it is, with what can be done about it beside it. */
@Component({
  selector: 'listing-condition-report-page-header',
  imports: [ListingHeader],
  template: `<div class="top">
    <entity-listing-header [listing]="listing()" />
    <div class="actions"><ng-content /></div>
  </div>`,
  styles: `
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
    /* It measures itself, so it has no width of its own to give. */
    entity-listing-header {
      flex: 1 1 100%;
      min-inline-size: 0;
    }
  `,
})
export class ConditionReportPageHeader {
  readonly listing = input.required<Listing>();
}
