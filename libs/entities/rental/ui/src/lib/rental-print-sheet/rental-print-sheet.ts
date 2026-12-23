import { Component, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Rental } from '@marketplace/entities/rental/model';

import { RentalLabel } from '../rental-label/rental-label';
import { RentalTitlePipe } from '../rental-title-pipe';

/** One rental on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-rental-print-sheet',
  imports: [DatePipe, MoneyPipe, RentalLabel, RentalTitlePipe, TextPipe],
  templateUrl: './rental-print-sheet.html',
  styleUrl: './rental-print-sheet.scss',
})
export class RentalPrintSheet {
  readonly rental = input.required<Rental>();

  protected print(): void {
    globalThis.print?.();
  }
}
