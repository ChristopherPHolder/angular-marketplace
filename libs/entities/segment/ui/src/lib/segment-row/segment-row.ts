import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  SEGMENT_MATCH_OPTIONS,
  Segment,
  segmentOption,
} from '@marketplace/entities/segment/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { SegmentLabel } from '../segment-label/segment-label';
import { SegmentTitlePipe } from '../segment-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-segment-row',
  imports: [
    Badge,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    NumberPipe,
    SegmentLabel,
    SegmentTitlePipe,
    TextPipe,
  ],
  templateUrl: './segment-row.html',
  styleUrl: './segment-row.scss',
})
export class SegmentRow {
  readonly segment = input.required<Segment>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly matchOption = computed(() =>
    segmentOption(SEGMENT_MATCH_OPTIONS, this.segment().match),
  );
}
