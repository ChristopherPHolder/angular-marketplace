import { Component, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Subscription } from '@marketplace/entities/subscription/model';

/** What people look for in a subscription. `<core-kind-highlight>` styles it. */
@Component({
  selector: 'entity-subscription-highlight',
  imports: [DatePipe, MoneyPipe, TextPipe],
  templateUrl: './subscription-highlight.html',
})
export class SubscriptionHighlight {
  readonly subscription = input.required<Subscription>();
}
