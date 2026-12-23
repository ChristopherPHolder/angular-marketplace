import {
  SubscriptionLoader,
  SubscriptionRepository,
} from '@marketplace/entities/subscription/data-access';
import {
  SUBSCRIPTION_PERIOD_OPTIONS,
  SUBSCRIPTION_STATUSES,
  Subscription,
  subscriptionTitle,
} from '@marketplace/entities/subscription/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load subscriptions, and what is worth knowing about each. */
export const subscriptionData = recordData<Subscription>({
  loader: SubscriptionLoader,
  repository: SubscriptionRepository,
  label: 'Subscription',
  failed: 'We couldn’t load the subscriptions',
  titleOf: subscriptionTitle,
  sort: 'nextAt',
  statuses: SUBSCRIPTION_STATUSES,
  choices: {
    status: SUBSCRIPTION_STATUSES,
    period: SUBSCRIPTION_PERIOD_OPTIONS,
  },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'price', label: 'Price', kind: 'money' },
    { name: 'period', label: 'Paid', kind: 'choice' },
  ],
});
