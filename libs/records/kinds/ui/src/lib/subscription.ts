import {
  SubscriptionCard,
  SubscriptionHighlight,
  SubscriptionInspector,
  SubscriptionLabel,
  SubscriptionRow,
  SubscriptionWays,
} from '@marketplace/entities/subscription/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws subscriptions. */
export const subscriptionViews: RecordViews = {
  input: 'subscription',
  inputs: 'subscriptions',
  ways: SubscriptionWays,
  row: SubscriptionRow,
  card: SubscriptionCard,
  label: SubscriptionLabel,
  inspector: SubscriptionInspector,
  looks: [SubscriptionLabel, SubscriptionHighlight, SubscriptionCard],
};
