import { Component, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { DocumentsOptions } from '../documents-options';
import { DocumentsRecord } from '../documents-record';

/** A table, whose rows become blocks where there is little room. */
@Component({
  selector: 'listing-documents-table',
  imports: [NumberPipe, Table, TableContainer, TextPipe],
  templateUrl: './documents-table.html',
})
export class DocumentsTable {
  readonly options = input.required<DocumentsOptions>();
  readonly rows = input.required<readonly DocumentsRecord[]>();
}
