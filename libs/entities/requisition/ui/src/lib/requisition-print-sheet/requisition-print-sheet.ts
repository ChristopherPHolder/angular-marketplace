import { Component, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Requisition } from '@marketplace/entities/requisition/model';

import { RequisitionLabel } from '../requisition-label/requisition-label';
import { RequisitionTitlePipe } from '../requisition-title-pipe';

/** One requisition on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-requisition-print-sheet',
  imports: [
    DatePipe,
    MoneyPipe,
    NumberPipe,
    RequisitionLabel,
    RequisitionTitlePipe,
    TextPipe,
  ],
  templateUrl: './requisition-print-sheet.html',
  styleUrl: './requisition-print-sheet.scss',
})
export class RequisitionPrintSheet {
  readonly requisition = input.required<Requisition>();

  protected print(): void {
    globalThis.print?.();
  }
}
