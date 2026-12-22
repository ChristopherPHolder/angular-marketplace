import { Component, computed, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Image } from '@marketplace/design-system/image';
import {
  GUIDE_STATUSES,
  Guide,
  guideOption,
  guideTitle,
} from '@marketplace/entities/guide/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { GuideHighlight } from '../guide-highlight/guide-highlight';

/** Guide for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-guide-card',
  imports: [
    Badge,
    Card,
    CardLink,
    DatePipe,
    GuideHighlight,
    Image,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './guide-card.html',
  styleUrl: './guide-card.scss',
})
export class GuideCard {
  readonly guide = input.required<Guide>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => guideTitle(this.guide()));
  protected readonly status = computed(() =>
    guideOption(GUIDE_STATUSES, this.guide().status),
  );
}
