import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  SUBSCRIPTION_PERIOD_OPTIONS,
  Subscription,
  subscriptionOption,
} from '@marketplace/entities/subscription/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { SubscriptionLabel } from '../subscription-label/subscription-label';
import { SubscriptionTitlePipe } from '../subscription-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-subscription-row',
  imports: [
    Badge,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    MoneyPipe,
    SubscriptionLabel,
    SubscriptionTitlePipe,
    TextPipe,
  ],
  templateUrl: './subscription-row.html',
  styleUrl: './subscription-row.scss',
})
export class SubscriptionRow {
  readonly subscription = input.required<Subscription>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly periodOption = computed(() =>
    subscriptionOption(SUBSCRIPTION_PERIOD_OPTIONS, this.subscription().period),
  );
}
