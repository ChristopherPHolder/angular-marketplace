import { Component, inject, model } from '@angular/core';
import {
  LISTING_STATUSES,
  ListingStatus,
} from '@marketplace/entities/listing/model';
import { InventoryStore } from '@marketplace/selling/inventory/data-access';
import { StageTab, StageTabs } from '@marketplace/selling/parts/ui';

/** What a seller works with. What is over is in the archive. */
const SHOWN: readonly ListingStatus[] = [
  'live',
  'reserved',
  'paused',
  'review',
  'rejected',
  'draft',
];

/** How many listings there are of each kind, and a way to see only those. */
@Component({
  selector: 'selling-inventory-tabs',
  imports: [StageTabs],
  template: `<selling-stage-tabs [tabs]="tabs" [(value)]="status" />`,
})
export class InventoryTabs {
  private readonly store = inject(InventoryStore);

  /** An empty text for all of them. */
  readonly status = model('');

  protected readonly tabs: readonly StageTab[] = SHOWN.flatMap((value) =>
    LISTING_STATUSES.filter((one) => one.value === value).map(({ label }) => ({
      value,
      label,
      count: this.store.count({ status: value }),
    })),
  );
}
