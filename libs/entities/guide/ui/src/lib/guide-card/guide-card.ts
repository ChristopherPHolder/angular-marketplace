import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Image } from '@marketplace/design-system/image';
import { Guide } from '@marketplace/entities/guide/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { GuideHighlight } from '../guide-highlight/guide-highlight';
import { GuideLabel } from '../guide-label/guide-label';
import { GuideTitlePipe } from '../guide-title-pipe';

/** Guide for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-guide-card',
  imports: [
    Card,
    CardLink,
    DatePipe,
    GuideHighlight,
    GuideLabel,
    GuideTitlePipe,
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
}
