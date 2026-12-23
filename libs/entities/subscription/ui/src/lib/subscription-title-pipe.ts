import { Pipe, PipeTransform } from '@angular/core';
import {
  Subscription,
  subscriptionTitle,
} from '@marketplace/entities/subscription/model';

/** What it is called: `{{ subscription | subscriptionTitle }}`. Nothing while there is none. */
@Pipe({ name: 'subscriptionTitle' })
export class SubscriptionTitlePipe implements PipeTransform {
  transform(subscription: Subscription | null | undefined): string {
    return subscription ? subscriptionTitle(subscription) : '';
  }
}
