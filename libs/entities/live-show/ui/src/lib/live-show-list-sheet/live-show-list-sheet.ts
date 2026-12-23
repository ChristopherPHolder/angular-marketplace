import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { LiveShow } from '@marketplace/entities/live-show/model';

import { LiveShowTitlePipe } from '../live-show-title-pipe';

/** All live shows as one table for paper, with sums below. */
@Component({
  selector: 'entity-live-show-list-sheet',
  imports: [DatePipe, LiveShowTitlePipe, NumberPipe, TextPipe],
  templateUrl: './live-show-list-sheet.html',
  styleUrl: './live-show-list-sheet.scss',
})
export class LiveShowListSheet {
  readonly liveShows = input.required<readonly LiveShow[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.liveShows();
    return {
      minutes: all.reduce((total, one) => total + (one.minutes ?? 0), 0),
      viewers: all.reduce((total, one) => total + (one.viewers ?? 0), 0),
    };
  });

  protected print(): void {
    globalThis.print?.();
  }
}
