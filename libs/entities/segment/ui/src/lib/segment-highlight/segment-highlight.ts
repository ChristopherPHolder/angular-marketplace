import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Segment, segmentGrowth } from '@marketplace/entities/segment/model';

/** What people look for in a segment. `<core-kind-highlight>` styles it. */
@Component({
  selector: 'entity-segment-highlight',
  imports: [NumberPipe, TextPipe],
  templateUrl: './segment-highlight.html',
})
export class SegmentHighlight {
  readonly segment = input.required<Segment>();

  protected readonly growth = computed(() => segmentGrowth(this.segment()));
}
