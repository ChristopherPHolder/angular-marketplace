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

/** Up to four segments next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-segment-comparison',
  imports: [DatePipe, MarketLink, NumberPipe, SegmentTitlePipe, TextPipe],
  templateUrl: './segment-comparison.html',
  styleUrl: './segment-comparison.scss',
})
export class SegmentComparison {
  readonly segments = input.required<readonly Segment[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.segments()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.segments().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    size: [...this.compared()].sort((a, b) => (b.size ?? 0) - (a.size ?? 0))[0]
      ?.id,
    sizeBefore: [...this.compared()].sort(
      (a, b) => (b.sizeBefore ?? 0) - (a.sizeBefore ?? 0),
    )[0]?.id,
  }));

  protected pick(id: string): void {
    const picked = this.picked();
    this.choice.set(
      picked.includes(id)
        ? picked.filter((one) => one !== id)
        : [...picked, id],
    );
  }

  protected differs(field: keyof Segment): boolean {
    return (
      new Set(this.compared().map((one) => JSON.stringify(one[field]))).size > 1
    );
  }
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly SEGMENT_MATCH_OPTIONS = SEGMENT_MATCH_OPTIONS;
}
