import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { ApiRequest } from '@marketplace/entities/api-request/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ApiRequestHighlight } from '../api-request-highlight/api-request-highlight';
import { ApiRequestTitlePipe } from '../api-request-title-pipe';

/** Request for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-api-request-card',
  imports: [
    ApiRequestHighlight,
    ApiRequestTitlePipe,
    Card,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './api-request-card.html',
  styleUrl: './api-request-card.scss',
})
export class ApiRequestCard {
  readonly apiRequest = input.required<ApiRequest>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
