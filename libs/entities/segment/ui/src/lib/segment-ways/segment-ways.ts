import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Segment } from '@marketplace/entities/segment/model';

import { SegmentBoard } from '../segment-board/segment-board';
import { SegmentMonth } from '../segment-month/segment-month';
import { SegmentTimeline } from '../segment-timeline/segment-timeline';
import { SegmentComparison } from '../segment-comparison/segment-comparison';
import { SegmentBreakdown } from '../segment-breakdown/segment-breakdown';
import { SegmentFigures } from '../segment-figures/segment-figures';
import { SegmentListSheet } from '../segment-list-sheet/segment-list-sheet';
import { SegmentBulk } from '../segment-bulk/segment-bulk';

/** The segments of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-segment-ways',
  imports: [
    SegmentBoard,
    SegmentBreakdown,
    SegmentBulk,
    SegmentComparison,
    SegmentFigures,
    SegmentListSheet,
    SegmentMonth,
    SegmentTimeline,
    TextPipe,
  ],
  templateUrl: './segment-ways.html',
  styleUrl: './segment-ways.scss',
})
export class SegmentWays {
  readonly segments = input.required<readonly Segment[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Segment['status'];
  }>();

  protected readonly way = signal('list');
}
