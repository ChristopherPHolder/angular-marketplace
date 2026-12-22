import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { SourceConnection } from '@marketplace/entities/source-connection/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { SourceConnectionHighlight } from '../source-connection-highlight/source-connection-highlight';
import { SourceConnectionLabel } from '../source-connection-label/source-connection-label';
import { SourceConnectionTitlePipe } from '../source-connection-title-pipe';

/** Connected source for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-source-connection-card',
  imports: [
    Card,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    SourceConnectionHighlight,
    SourceConnectionLabel,
    SourceConnectionTitlePipe,
    TextPipe,
  ],
  templateUrl: './source-connection-card.html',
  styleUrl: './source-connection-card.scss',
})
export class SourceConnectionCard {
  readonly sourceConnection = input.required<SourceConnection>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
