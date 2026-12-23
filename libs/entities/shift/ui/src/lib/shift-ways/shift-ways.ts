import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Shift } from '@marketplace/entities/shift/model';

import { ShiftBoard } from '../shift-board/shift-board';
import { ShiftMonth } from '../shift-month/shift-month';
import { ShiftTimeline } from '../shift-timeline/shift-timeline';
import { ShiftComparison } from '../shift-comparison/shift-comparison';
import { ShiftBreakdown } from '../shift-breakdown/shift-breakdown';
import { ShiftListSheet } from '../shift-list-sheet/shift-list-sheet';
import { ShiftBulk } from '../shift-bulk/shift-bulk';

/** The shifts of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-shift-ways',
  imports: [
    ShiftBoard,
    ShiftBreakdown,
    ShiftBulk,
    ShiftComparison,
    ShiftListSheet,
    ShiftMonth,
    ShiftTimeline,
    TextPipe,
  ],
  templateUrl: './shift-ways.html',
  styleUrl: './shift-ways.scss',
})
export class ShiftWays {
  readonly shifts = input.required<readonly Shift[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Shift['status'];
  }>();

  protected readonly way = signal('list');
}
