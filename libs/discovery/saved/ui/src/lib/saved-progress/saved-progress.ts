import { Component, input } from '@angular/core';
import { StatusWay } from '@marketplace/core/processes/ui';
import {
  LISTING_STATUSES,
  ListingStatus,
} from '@marketplace/entities/listing/model';

const WAY: readonly ListingStatus[] = ['draft', 'review', 'live', 'reserved'];

/** How far one is on its usual way from “Draft” to “Reserved”. */
@Component({
  selector: 'discovery-saved-progress',
  imports: [StatusWay],
  template: `<core-status-way
    [status]="status()"
    [statuses]="statuses"
    [way]="way"
  />`,
})
export class SavedProgress {
  readonly status = input.required<ListingStatus>();

  protected readonly statuses = LISTING_STATUSES;
  protected readonly way = WAY;
}
