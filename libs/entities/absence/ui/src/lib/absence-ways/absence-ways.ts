import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Absence } from '@marketplace/entities/absence/model';

import { AbsenceBoard } from '../absence-board/absence-board';
import { AbsenceMonth } from '../absence-month/absence-month';
import { AbsenceTimeline } from '../absence-timeline/absence-timeline';
import { AbsenceComparison } from '../absence-comparison/absence-comparison';
import { AbsenceBreakdown } from '../absence-breakdown/absence-breakdown';
import { AbsenceListSheet } from '../absence-list-sheet/absence-list-sheet';
import { AbsenceBulk } from '../absence-bulk/absence-bulk';

/** The absences of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-absence-ways',
  imports: [
    AbsenceBoard,
    AbsenceBreakdown,
    AbsenceBulk,
    AbsenceComparison,
    AbsenceListSheet,
    AbsenceMonth,
    AbsenceTimeline,
    TextPipe,
  ],
  templateUrl: './absence-ways.html',
  styleUrl: './absence-ways.scss',
})
export class AbsenceWays {
  readonly absences = input.required<readonly Absence[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Absence['status'];
  }>();

  protected readonly way = signal('list');
}
