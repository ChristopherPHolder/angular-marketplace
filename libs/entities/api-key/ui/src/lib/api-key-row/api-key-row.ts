import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  API_KEY_MODE_OPTIONS,
  ApiKey,
  apiKeyOption,
} from '@marketplace/entities/api-key/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ApiKeyLabel } from '../api-key-label/api-key-label';
import { ApiKeyTitlePipe } from '../api-key-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-api-key-row',
  imports: [
    ApiKeyLabel,
    ApiKeyTitlePipe,
    Badge,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './api-key-row.html',
  styleUrl: './api-key-row.scss',
})
export class ApiKeyRow {
  readonly apiKey = input.required<ApiKey>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly modeOption = computed(() =>
    apiKeyOption(API_KEY_MODE_OPTIONS, this.apiKey().mode),
  );
}
