import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { ApiKey } from '@marketplace/entities/api-key/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ApiKeyHighlight } from '../api-key-highlight/api-key-highlight';
import { ApiKeyLabel } from '../api-key-label/api-key-label';
import { ApiKeyTitlePipe } from '../api-key-title-pipe';

/** API key for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-api-key-card',
  imports: [
    ApiKeyHighlight,
    ApiKeyLabel,
    ApiKeyTitlePipe,
    Card,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './api-key-card.html',
  styleUrl: './api-key-card.scss',
})
export class ApiKeyCard {
  readonly apiKey = input.required<ApiKey>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
