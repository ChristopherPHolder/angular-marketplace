import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Season } from '@marketplace/entities/season/model';

import { SeasonTitlePipe } from '../season-title-pipe';

/** All season tickets as one table for paper, with sums below. */
@Component({
  selector: 'entity-season-list-sheet',
  imports: [DatePipe, NumberPipe, SeasonTitlePipe, TextPipe],
  templateUrl: './season-list-sheet.html',
  styleUrl: './season-list-sheet.scss',
})
export class SeasonListSheet {
  readonly seasons = input.required<readonly Season[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.seasons();
    return {
      atMost: all.reduce((total, one) => total + (one.atMost ?? 0), 0),
      sold: all.reduce((total, one) => total + (one.sold ?? 0), 0),
    };
  });

  protected print(): void {
    globalThis.print?.();
  }
}
