import { Routes } from '@angular/router';
import { recordRoutes } from '@marketplace/records/parts/feature-record';

/**
 * Outreach: the records of the market.
 * Only for people with `records.outreach.view`.
 */
export const routes: Routes = recordRoutes({
  domain: 'outreach',
  entries: [
    {
      kind: 'campaign',
      path: 'campaigns',
      page: 'campaign-record',
      label: 'Campaign',
      labelMany: 'Campaigns',
    },
    {
      kind: 'marketing-campaign',
      path: 'marketing-campaigns',
      page: 'marketing-campaign-record',
      label: 'Marketing campaign',
      labelMany: 'Marketing campaigns',
    },
    {
      kind: 'message-template',
      path: 'message-templates',
      page: 'message-template-record',
      label: 'Message',
      labelMany: 'Messages',
    },
    {
      kind: 'notification',
      path: 'notifications',
      page: 'notification-record',
      label: 'Notification',
      labelMany: 'Notifications',
    },
    {
      kind: 'conversation',
      path: 'conversations',
      page: 'conversation-record',
      label: 'Conversation',
      labelMany: 'Conversations',
    },
    {
      kind: 'segment',
      path: 'segments',
      page: 'segment-record',
      label: 'Segment',
      labelMany: 'Segments',
    },
    {
      kind: 'experiment',
      path: 'experiments',
      page: 'experiment-record',
      label: 'Experiment',
      labelMany: 'Experiments',
    },
    {
      kind: 'reward',
      path: 'rewards',
      page: 'reward-record',
      label: 'Reward',
      labelMany: 'Rewards',
    },
    {
      kind: 'goal',
      path: 'goals',
      page: 'goal-record',
      label: 'Goal',
      labelMany: 'Goals',
    },
  ],
});
