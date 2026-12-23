import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  SEGMENT_MATCH_OPTIONS,
  Segment,
} from '@marketplace/entities/segment/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { SegmentTitlePipe } from '../segment-title-pipe';

/** Segments in the order of updated, month by month. */
@Component({
  selector: 'entity-segment-timeline',
  imports: [DatePipe, MarketLink, NumberPipe, SegmentTitlePipe, TextPipe],
  templateUrl: './segment-timeline.html',
  styleUrl: './segment-timeline.scss',
})
export class SegmentTimeline {
  readonly segments = input.required<readonly Segment[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.segments()
      .filter((one) => one.updatedAt)
      .sort((a, b) => (a.updatedAt ?? '').localeCompare(b.updatedAt ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, Segment[]>();
    for (const one of dated) {
      const month = (one.updatedAt ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly SEGMENT_MATCH_OPTIONS = SEGMENT_MATCH_OPTIONS;
}
