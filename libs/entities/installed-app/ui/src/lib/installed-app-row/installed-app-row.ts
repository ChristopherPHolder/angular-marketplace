import { Component, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { InstalledApp } from '@marketplace/entities/installed-app/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { InstalledAppLabel } from '../installed-app-label/installed-app-label';
import { InstalledAppTitlePipe } from '../installed-app-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-installed-app-row',
  imports: [
    CardLink,
    DatePipe,
    Icon,
    InstalledAppLabel,
    InstalledAppTitlePipe,
    MarketLink,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './installed-app-row.html',
  styleUrl: './installed-app-row.scss',
})
export class InstalledAppRow {
  readonly installedApp = input.required<InstalledApp>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
