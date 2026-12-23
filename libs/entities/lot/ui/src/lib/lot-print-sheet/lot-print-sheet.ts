import { Component, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Lot } from '@marketplace/entities/lot/model';

import { LotLabel } from '../lot-label/lot-label';
import { LotTitlePipe } from '../lot-title-pipe';

/** One lot on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-lot-print-sheet',
  imports: [DatePipe, LotLabel, LotTitlePipe, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './lot-print-sheet.html',
  styleUrl: './lot-print-sheet.scss',
})
export class LotPrintSheet {
  readonly lot = input.required<Lot>();

  protected print(): void {
    globalThis.print?.();
  }
}
