import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Case } from '@marketplace/entities/case/model';

import { CaseBoard } from '../case-board/case-board';
import { CaseMonth } from '../case-month/case-month';
import { CaseTimeline } from '../case-timeline/case-timeline';
import { CaseComparison } from '../case-comparison/case-comparison';
import { CaseBreakdown } from '../case-breakdown/case-breakdown';
import { CaseListSheet } from '../case-list-sheet/case-list-sheet';
import { CaseBulk } from '../case-bulk/case-bulk';

/** The cases of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-case-ways',
  imports: [
    CaseBoard,
    CaseBreakdown,
    CaseBulk,
    CaseComparison,
    CaseListSheet,
    CaseMonth,
    CaseTimeline,
    TextPipe,
  ],
  templateUrl: './case-ways.html',
  styleUrl: './case-ways.scss',
})
export class CaseWays {
  readonly cases = input.required<readonly Case[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Case['status'];
  }>();

  protected readonly way = signal('list');
}
