import { Component, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Consignment } from '@marketplace/entities/consignment/model';

import { ConsignmentLabel } from '../consignment-label/consignment-label';
import { ConsignmentTitlePipe } from '../consignment-title-pipe';

/** One consignment on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-consignment-print-sheet',
  imports: [
    ConsignmentLabel,
    ConsignmentTitlePipe,
    DatePipe,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './consignment-print-sheet.html',
  styleUrl: './consignment-print-sheet.scss',
})
export class ConsignmentPrintSheet {
  readonly consignment = input.required<Consignment>();

  protected print(): void {
    globalThis.print?.();
  }
}
