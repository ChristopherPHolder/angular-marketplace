import { Component, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Till } from '@marketplace/entities/till/model';

import { TillLabel } from '../till-label/till-label';
import { TillTitlePipe } from '../till-title-pipe';

/** One till on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-till-print-sheet',
  imports: [
    DatePipe,
    MoneyPipe,
    NumberPipe,
    TextPipe,
    TillLabel,
    TillTitlePipe,
  ],
  templateUrl: './till-print-sheet.html',
  styleUrl: './till-print-sheet.scss',
})
export class TillPrintSheet {
  readonly till = input.required<Till>();

  protected print(): void {
    globalThis.print?.();
  }
}
