import { Component, input } from '@angular/core';
import {
  AmountPipe,
  DatePipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { ServiceRecordsOptions } from '../service-records-options';
import { ServiceRecordsRecord } from '../service-records-record';

/** A table, whose rows become blocks where there is little room. */
@Component({
  selector: 'listing-service-records-table',
  imports: [AmountPipe, DatePipe, Table, TableContainer, TextPipe],
  templateUrl: './service-records-table.html',
})
export class ServiceRecordsTable {
  readonly options = input.required<ServiceRecordsOptions>();
  readonly rows = input.required<readonly ServiceRecordsRecord[]>();
}
