import { Component, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Subscription } from '@marketplace/entities/subscription/model';

/** What people look for in a subscription. Every larger view has it in it. */
@Component({
  selector: 'entity-subscription-highlight',
  imports: [DatePipe, MoneyPipe, TextPipe],
  templateUrl: './subscription-highlight.html',
  styleUrl: './subscription-highlight.scss',
})
export class SubscriptionHighlight {
  readonly subscription = input.required<Subscription>();
}
