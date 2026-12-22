import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Avatar } from '@marketplace/design-system/avatar';
import { Card, CardLink } from '@marketplace/design-system/card';
import { App } from '@marketplace/entities/app/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { AppHighlight } from '../app-highlight/app-highlight';
import { AppLabel } from '../app-label/app-label';
import { AppTitlePipe } from '../app-title-pipe';

/** App for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-app-card',
  imports: [
    AppHighlight,
    AppLabel,
    AppTitlePipe,
    Avatar,
    Card,
    CardLink,
    DatePipe,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './app-card.html',
  styleUrl: './app-card.scss',
})
export class AppCard {
  readonly app = input.required<App>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
