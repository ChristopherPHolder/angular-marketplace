import { Component, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Goal } from '@marketplace/entities/goal/model';

import { GoalLabel } from '../goal-label/goal-label';
import { GoalTitlePipe } from '../goal-title-pipe';

/** One goal on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-goal-print-sheet',
  imports: [DatePipe, GoalLabel, GoalTitlePipe, NumberPipe, TextPipe],
  templateUrl: './goal-print-sheet.html',
  styleUrl: './goal-print-sheet.scss',
})
export class GoalPrintSheet {
  readonly goal = input.required<Goal>();

  protected print(): void {
    globalThis.print?.();
  }
}
