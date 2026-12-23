import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Till } from '@marketplace/entities/till/model';

import { TillBoard } from '../till-board/till-board';
import { TillMonth } from '../till-month/till-month';
import { TillTimeline } from '../till-timeline/till-timeline';
import { TillComparison } from '../till-comparison/till-comparison';
import { TillBreakdown } from '../till-breakdown/till-breakdown';
import { TillFigures } from '../till-figures/till-figures';
import { TillListSheet } from '../till-list-sheet/till-list-sheet';
import { TillBulk } from '../till-bulk/till-bulk';

/** The tills of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-till-ways',
  imports: [
    TextPipe,
    TillBoard,
    TillBreakdown,
    TillBulk,
    TillComparison,
    TillFigures,
    TillListSheet,
    TillMonth,
    TillTimeline,
  ],
  templateUrl: './till-ways.html',
  styleUrl: './till-ways.scss',
})
export class TillWays {
  readonly tills = input.required<readonly Till[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Till['status'];
  }>();

  protected readonly way = signal('list');
}
