import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { OwnershipTimelineOptions } from '../ownership-timeline-options';
import { OwnershipTimelineRecord } from '../ownership-timeline-record';

/** A table, whose rows become blocks where there is little room. */
@Component({
  selector: 'listing-ownership-timeline-table',
  imports: [DatePipe, Table, TableContainer, TextPipe],
  templateUrl: './ownership-timeline-table.html',
})
export class OwnershipTimelineTable {
  readonly options = input.required<OwnershipTimelineOptions>();
  readonly rows = input.required<readonly OwnershipTimelineRecord[]>();
}
