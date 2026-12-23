import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Repair } from '@marketplace/entities/repair/model';

import { RepairBoard } from '../repair-board/repair-board';
import { RepairMonth } from '../repair-month/repair-month';
import { RepairTimeline } from '../repair-timeline/repair-timeline';
import { RepairComparison } from '../repair-comparison/repair-comparison';
import { RepairBreakdown } from '../repair-breakdown/repair-breakdown';
import { RepairFigures } from '../repair-figures/repair-figures';
import { RepairListSheet } from '../repair-list-sheet/repair-list-sheet';
import { RepairBulk } from '../repair-bulk/repair-bulk';

/** The repairs of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-repair-ways',
  imports: [
    RepairBoard,
    RepairBreakdown,
    RepairBulk,
    RepairComparison,
    RepairFigures,
    RepairListSheet,
    RepairMonth,
    RepairTimeline,
    TextPipe,
  ],
  templateUrl: './repair-ways.html',
  styleUrl: './repair-ways.scss',
})
export class RepairWays {
  readonly repairs = input.required<readonly Repair[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Repair['status'];
  }>();

  protected readonly way = signal('list');
}
