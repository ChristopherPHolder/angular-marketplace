import { Component, input, signal } from '@angular/core';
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

/** Everything about one segment beside a list, in groups that fold. */
@Component({
  selector: 'entity-segment-detail-panel',
  imports: [DatePipe, NumberPipe, SegmentTitlePipe, TextPipe],
  templateUrl: './segment-detail-panel.html',
  styleUrl: './segment-detail-panel.scss',
})
export class SegmentDetailPanel {
  readonly segment = input.required<Segment>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly SEGMENT_MATCH_OPTIONS = SEGMENT_MATCH_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.segment().id);
    this.copied.set(true);
  }
}
