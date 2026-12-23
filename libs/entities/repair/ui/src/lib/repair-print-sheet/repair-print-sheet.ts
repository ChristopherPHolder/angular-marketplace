import { Component, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Repair } from '@marketplace/entities/repair/model';

import { RepairLabel } from '../repair-label/repair-label';
import { RepairTitlePipe } from '../repair-title-pipe';

/** One repair on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-repair-print-sheet',
  imports: [
    DatePipe,
    MoneyPipe,
    NumberPipe,
    RepairLabel,
    RepairTitlePipe,
    TextPipe,
  ],
  templateUrl: './repair-print-sheet.html',
  styleUrl: './repair-print-sheet.scss',
})
export class RepairPrintSheet {
  readonly repair = input.required<Repair>();

  protected print(): void {
    globalThis.print?.();
  }
}
