import { Component, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Cover } from '@marketplace/entities/cover/model';

import { CoverLabel } from '../cover-label/cover-label';
import { CoverTitlePipe } from '../cover-title-pipe';

/** One cover on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-cover-print-sheet',
  imports: [CoverLabel, CoverTitlePipe, DatePipe, MoneyPipe, TextPipe],
  templateUrl: './cover-print-sheet.html',
  styleUrl: './cover-print-sheet.scss',
})
export class CoverPrintSheet {
  readonly cover = input.required<Cover>();

  protected print(): void {
    globalThis.print?.();
  }
}
