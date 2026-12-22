import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Avatar } from '@marketplace/design-system/avatar';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import {
  APP_CATEGORY_OPTIONS,
  APP_PRICING_OPTIONS,
  App,
  appOption,
} from '@marketplace/entities/app/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { AppLabel } from '../app-label/app-label';
import { AppTitlePipe } from '../app-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-app-row',
  imports: [
    AppLabel,
    AppTitlePipe,
    Avatar,
    Badge,
    CardLink,
    MarketLink,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './app-row.html',
  styleUrl: './app-row.scss',
})
export class AppRow {
  readonly app = input.required<App>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly categoryOption = computed(() =>
    appOption(APP_CATEGORY_OPTIONS, this.app().category),
  );
  protected readonly pricingOption = computed(() =>
    appOption(APP_PRICING_OPTIONS, this.app().pricing),
  );
}
