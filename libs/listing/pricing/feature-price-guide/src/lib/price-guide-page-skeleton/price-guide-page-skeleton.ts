import { Component } from '@angular/core';
import { ListingSkeleton } from '@marketplace/entities/listing/ui';

/** Keeps the place free while the newest load. */
@Component({
  selector: 'listing-price-guide-page-skeleton',
  imports: [ListingSkeleton],
  template: `<entity-listing-skeleton like="card" [count]="3" />`,
})
export class PriceGuidePageSkeleton {}
