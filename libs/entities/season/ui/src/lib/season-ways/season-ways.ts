import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Season } from '@marketplace/entities/season/model';

import { SeasonBoard } from '../season-board/season-board';
import { SeasonMonth } from '../season-month/season-month';
import { SeasonTimeline } from '../season-timeline/season-timeline';
import { SeasonComparison } from '../season-comparison/season-comparison';
import { SeasonBreakdown } from '../season-breakdown/season-breakdown';
import { SeasonFigures } from '../season-figures/season-figures';
import { SeasonListSheet } from '../season-list-sheet/season-list-sheet';
import { SeasonBulk } from '../season-bulk/season-bulk';

/** The season tickets of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-season-ways',
  imports: [
    SeasonBoard,
    SeasonBreakdown,
    SeasonBulk,
    SeasonComparison,
    SeasonFigures,
    SeasonListSheet,
    SeasonMonth,
    SeasonTimeline,
    TextPipe,
  ],
  templateUrl: './season-ways.html',
  styleUrl: './season-ways.scss',
})
export class SeasonWays {
  readonly seasons = input.required<readonly Season[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Season['status'];
  }>();

  protected readonly way = signal('list');
}
