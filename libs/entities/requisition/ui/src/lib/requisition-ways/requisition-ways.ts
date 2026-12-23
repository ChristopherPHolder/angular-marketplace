import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Requisition } from '@marketplace/entities/requisition/model';

import { RequisitionBoard } from '../requisition-board/requisition-board';
import { RequisitionMonth } from '../requisition-month/requisition-month';
import { RequisitionTimeline } from '../requisition-timeline/requisition-timeline';
import { RequisitionComparison } from '../requisition-comparison/requisition-comparison';
import { RequisitionBreakdown } from '../requisition-breakdown/requisition-breakdown';
import { RequisitionFigures } from '../requisition-figures/requisition-figures';
import { RequisitionListSheet } from '../requisition-list-sheet/requisition-list-sheet';
import { RequisitionBulk } from '../requisition-bulk/requisition-bulk';

/** The requisitions of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-requisition-ways',
  imports: [
    RequisitionBoard,
    RequisitionBreakdown,
    RequisitionBulk,
    RequisitionComparison,
    RequisitionFigures,
    RequisitionListSheet,
    RequisitionMonth,
    RequisitionTimeline,
    TextPipe,
  ],
  templateUrl: './requisition-ways.html',
  styleUrl: './requisition-ways.scss',
})
export class RequisitionWays {
  readonly requisitions = input.required<readonly Requisition[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Requisition['status'];
  }>();

  protected readonly way = signal('list');
}
