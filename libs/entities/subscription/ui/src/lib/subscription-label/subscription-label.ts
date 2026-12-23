import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  SUBSCRIPTION_STATUSES,
  Subscription,
  subscriptionOption,
} from '@marketplace/entities/subscription/model';

/** Where it stands, in a word and a color: trying it, active, paused, payment failed, cancelled. */
@Component({
  selector: 'entity-subscription-label',
  imports: [Badge, TextPipe],
  templateUrl: './subscription-label.html',
  styleUrl: './subscription-label.scss',
})
export class SubscriptionLabel {
  readonly subscription = input.required<Subscription>();

  protected readonly status = computed(() =>
    subscriptionOption(SUBSCRIPTION_STATUSES, this.subscription().status),
  );
}
