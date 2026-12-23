import { Component, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { ApiRequest } from '@marketplace/entities/api-request/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ApiRequestTitlePipe } from '../api-request-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-api-request-row',
  imports: [
    ApiRequestTitlePipe,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './api-request-row.html',
  styleUrl: './api-request-row.scss',
})
export class ApiRequestRow {
  readonly apiRequest = input.required<ApiRequest>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
