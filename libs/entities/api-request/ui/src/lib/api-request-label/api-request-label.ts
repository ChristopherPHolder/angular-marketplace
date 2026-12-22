import { Component, input } from '@angular/core';

import { Icon } from '@marketplace/design-system/icon';
import { ApiRequest } from '@marketplace/entities/api-request/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ApiRequestTitlePipe } from '../api-request-title-pipe';

/** Its name in a line of text, with a small icon. */
@Component({
  selector: 'entity-api-request-label',
  imports: [ApiRequestTitlePipe, Icon, MarketLink],
  templateUrl: './api-request-label.html',
  styleUrl: './api-request-label.scss',
})
export class ApiRequestLabel {
  readonly apiRequest = input.required<ApiRequest>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
