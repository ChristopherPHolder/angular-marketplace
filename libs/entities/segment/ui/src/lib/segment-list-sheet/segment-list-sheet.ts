import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  SEGMENT_MATCH_OPTIONS,
  Segment,
} from '@marketplace/entities/segment/model';

import { SegmentTitlePipe } from '../segment-title-pipe';

/** All segments as one table for paper, with sums below. */
@Component({
  selector: 'entity-segment-list-sheet',
  imports: [DatePipe, NumberPipe, SegmentTitlePipe, TextPipe],
  templateUrl: './segment-list-sheet.html',
  styleUrl: './segment-list-sheet.scss',
})
export class SegmentListSheet {
  readonly segments = input.required<readonly Segment[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.segments();
    return {
      size: all.reduce((total, one) => total + (one.size ?? 0), 0),
      sizeBefore: all.reduce((total, one) => total + (one.sizeBefore ?? 0), 0),
    };
  });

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
