import { Component, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { LiveShow } from '@marketplace/entities/live-show/model';

import { LiveShowLabel } from '../live-show-label/live-show-label';
import { LiveShowTitlePipe } from '../live-show-title-pipe';

/** One live show on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-live-show-print-sheet',
  imports: [DatePipe, LiveShowLabel, LiveShowTitlePipe, NumberPipe, TextPipe],
  templateUrl: './live-show-print-sheet.html',
  styleUrl: './live-show-print-sheet.scss',
})
export class LiveShowPrintSheet {
  readonly liveShow = input.required<LiveShow>();

  protected print(): void {
    globalThis.print?.();
  }
}
