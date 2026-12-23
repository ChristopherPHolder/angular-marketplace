import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Image } from '@marketplace/design-system/image';
import {
  GUIDE_KIND_OPTIONS,
  Guide,
  guideOption,
} from '@marketplace/entities/guide/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { GuideLabel } from '../guide-label/guide-label';
import { GuideTitlePipe } from '../guide-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-guide-row',
  imports: [
    Badge,
    CardLink,
    DatePipe,
    GuideLabel,
    GuideTitlePipe,
    Image,
    MarketLink,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './guide-row.html',
  styleUrl: './guide-row.scss',
})
export class GuideRow {
  readonly guide = input.required<Guide>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly kindOption = computed(() =>
    guideOption(GUIDE_KIND_OPTIONS, this.guide().kind),
  );
}
