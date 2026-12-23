import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Segment } from '@marketplace/entities/segment/model';

import { SegmentDetailPanel } from '../segment-detail-panel/segment-detail-panel';
import { SegmentPrintSheet } from '../segment-print-sheet/segment-print-sheet';
import { SegmentQuickEdit } from '../segment-quick-edit/segment-quick-edit';
import { SegmentActivity } from '../segment-activity/segment-activity';
import { SegmentFlow } from '../segment-flow/segment-flow';

/** More ways to look at one segment. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-segment-inspector',
  imports: [
    SegmentActivity,
    SegmentDetailPanel,
    SegmentFlow,
    SegmentPrintSheet,
    SegmentQuickEdit,
    TextPipe,
  ],
  templateUrl: './segment-inspector.html',
  styleUrl: './segment-inspector.scss',
})
export class SegmentInspector {
  readonly segment = input.required<Segment>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Segment>>();

  protected readonly way = signal('');
}
