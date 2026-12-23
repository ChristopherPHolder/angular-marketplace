import { Component, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Season } from '@marketplace/entities/season/model';

import { SeasonLabel } from '../season-label/season-label';
import { SeasonTitlePipe } from '../season-title-pipe';

/** One season ticket on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-season-print-sheet',
  imports: [DatePipe, NumberPipe, SeasonLabel, SeasonTitlePipe, TextPipe],
  templateUrl: './season-print-sheet.html',
  styleUrl: './season-print-sheet.scss',
})
export class SeasonPrintSheet {
  readonly season = input.required<Season>();

  protected print(): void {
    globalThis.print?.();
  }
}
