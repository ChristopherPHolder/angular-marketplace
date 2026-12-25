import { KindViews } from '@marketplace/core/kinds/util';
import {
  Subscription,
  SUBSCRIPTION_KIND,
} from '@marketplace/entities/subscription/model';
import { SubscriptionHighlight } from './subscription-highlight/subscription-highlight';

/** What only subscriptions have, for the views and pages that all kinds share. */
export const SUBSCRIPTION_VIEWS: KindViews<Subscription> = {
  kind: SUBSCRIPTION_KIND,
  highlight: SubscriptionHighlight,
};
