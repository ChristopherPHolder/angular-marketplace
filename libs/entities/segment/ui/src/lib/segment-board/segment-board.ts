import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  SEGMENT_MATCH_OPTIONS,
  SEGMENT_STATUSES,
  Segment,
} from '@marketplace/entities/segment/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { SegmentTitlePipe } from '../segment-title-pipe';

/** Segments in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-segment-board',
  imports: [DatePipe, MarketLink, NumberPipe, SegmentTitlePipe, TextPipe],
  templateUrl: './segment-board.html',
  styleUrl: './segment-board.scss',
})
export class SegmentBoard {
  readonly segments = input.required<readonly Segment[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    SEGMENT_STATUSES.map((status) => {
      const all = this.segments().filter((one) => one.status === status.value);
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.size ?? 0), 0),
      };
    }),
  );

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly SEGMENT_MATCH_OPTIONS = SEGMENT_MATCH_OPTIONS;
}
