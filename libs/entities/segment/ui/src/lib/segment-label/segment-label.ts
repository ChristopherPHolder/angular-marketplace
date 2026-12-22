import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  SEGMENT_STATUSES,
  Segment,
  segmentOption,
} from '@marketplace/entities/segment/model';

/** Where it stands, in a word and a color: draft, in use, paused, archived. */
@Component({
  selector: 'entity-segment-label',
  imports: [Badge, TextPipe],
  templateUrl: './segment-label.html',
  styleUrl: './segment-label.scss',
})
export class SegmentLabel {
  readonly segment = input.required<Segment>();

  protected readonly status = computed(() =>
    segmentOption(SEGMENT_STATUSES, this.segment().status),
  );
}
