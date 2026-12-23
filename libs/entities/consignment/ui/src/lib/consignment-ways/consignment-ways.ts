import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Consignment } from '@marketplace/entities/consignment/model';

import { ConsignmentBoard } from '../consignment-board/consignment-board';
import { ConsignmentMonth } from '../consignment-month/consignment-month';
import { ConsignmentTimeline } from '../consignment-timeline/consignment-timeline';
import { ConsignmentComparison } from '../consignment-comparison/consignment-comparison';
import { ConsignmentBreakdown } from '../consignment-breakdown/consignment-breakdown';
import { ConsignmentFigures } from '../consignment-figures/consignment-figures';
import { ConsignmentListSheet } from '../consignment-list-sheet/consignment-list-sheet';
import { ConsignmentBulk } from '../consignment-bulk/consignment-bulk';

/** The consignments of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-consignment-ways',
  imports: [
    ConsignmentBoard,
    ConsignmentBreakdown,
    ConsignmentBulk,
    ConsignmentComparison,
    ConsignmentFigures,
    ConsignmentListSheet,
    ConsignmentMonth,
    ConsignmentTimeline,
    TextPipe,
  ],
  templateUrl: './consignment-ways.html',
  styleUrl: './consignment-ways.scss',
})
export class ConsignmentWays {
  readonly consignments = input.required<readonly Consignment[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Consignment['status'];
  }>();

  protected readonly way = signal('list');
}
