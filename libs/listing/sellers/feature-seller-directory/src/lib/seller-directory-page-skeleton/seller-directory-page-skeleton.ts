import { Component } from '@angular/core';
import { SellerSkeleton } from '@marketplace/entities/seller/ui';

/** Keeps the place free while the list loads. */
@Component({
  selector: 'listing-seller-directory-page-skeleton',
  imports: [SellerSkeleton],
  template: `<entity-seller-skeleton like="card" [count]="8" />`,
})
export class SellerDirectoryPageSkeleton {}
