import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { InstalledApp } from '@marketplace/entities/installed-app/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { InstalledAppHighlight } from '../installed-app-highlight/installed-app-highlight';
import { InstalledAppLabel } from '../installed-app-label/installed-app-label';
import { InstalledAppTitlePipe } from '../installed-app-title-pipe';

/** Installed app for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-installed-app-card',
  imports: [
    Card,
    CardLink,
    DatePipe,
    Icon,
    InstalledAppHighlight,
    InstalledAppLabel,
    InstalledAppTitlePipe,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './installed-app-card.html',
  styleUrl: './installed-app-card.scss',
})
export class InstalledAppCard {
  readonly installedApp = input.required<InstalledApp>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
