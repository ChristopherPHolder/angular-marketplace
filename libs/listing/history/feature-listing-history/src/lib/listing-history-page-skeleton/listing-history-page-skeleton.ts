import { Component } from '@angular/core';
import { ListingSkeleton } from '@marketplace/entities/listing/ui';

/** Keeps the place free while the list loads. */
@Component({
  selector: 'listing-listing-history-page-skeleton',
  imports: [ListingSkeleton],
  template: `<entity-listing-skeleton like="card" [count]="8" />`,
})
export class ListingHistoryPageSkeleton {}
