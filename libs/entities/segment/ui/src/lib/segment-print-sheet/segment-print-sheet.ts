import { Component, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  SEGMENT_MATCH_OPTIONS,
  Segment,
} from '@marketplace/entities/segment/model';

import { SegmentLabel } from '../segment-label/segment-label';
import { SegmentTitlePipe } from '../segment-title-pipe';

/** One segment on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-segment-print-sheet',
  imports: [DatePipe, NumberPipe, SegmentLabel, SegmentTitlePipe, TextPipe],
  templateUrl: './segment-print-sheet.html',
  styleUrl: './segment-print-sheet.scss',
})
export class SegmentPrintSheet {
  readonly segment = input.required<Segment>();

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly SEGMENT_MATCH_OPTIONS = SEGMENT_MATCH_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
