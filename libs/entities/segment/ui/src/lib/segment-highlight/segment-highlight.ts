import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Segment, segmentGrowth } from '@marketplace/entities/segment/model';

/** What people look for in a segment. Every larger view has it in it. */
@Component({
  selector: 'entity-segment-highlight',
  imports: [NumberPipe, TextPipe],
  templateUrl: './segment-highlight.html',
  styleUrl: './segment-highlight.scss',
})
export class SegmentHighlight {
  readonly segment = input.required<Segment>();

  protected readonly growth = computed(() => segmentGrowth(this.segment()));
}
