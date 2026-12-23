import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Outreach: the records of the market.
 * Only for people with `records.outreach.view`.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [permissionGuard('records.outreach.view')],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'campaigns' },
      {
        path: 'campaigns',
        title: 'Campaigns',
        resolve: { page: pageLayout('records/outreach/campaigns') },
        loadComponent: async () =>
          (await import('@marketplace/records/outreach/feature-campaigns'))
            .CampaignsPage,
      },
      {
        path: 'campaigns/:id',
        title: 'Campaign',
        resolve: { page: pageLayout('records/outreach/campaign-record') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/records/outreach/feature-campaign-record'
            )
          ).CampaignRecordPage,
      },
      {
        path: 'marketing-campaigns',
        title: 'Marketing campaigns',
        resolve: { page: pageLayout('records/outreach/marketing-campaigns') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/records/outreach/feature-marketing-campaigns'
            )
          ).MarketingCampaignsPage,
      },
      {
        path: 'marketing-campaigns/:id',
        title: 'Marketing campaign',
        resolve: {
          page: pageLayout('records/outreach/marketing-campaign-record'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/records/outreach/feature-marketing-campaign-record'
            )
          ).MarketingCampaignRecordPage,
      },
      {
        path: 'message-templates',
        title: 'Messages',
        resolve: { page: pageLayout('records/outreach/message-templates') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/records/outreach/feature-message-templates'
            )
          ).MessageTemplatesPage,
      },
      {
        path: 'message-templates/:id',
        title: 'Message',
        resolve: {
          page: pageLayout('records/outreach/message-template-record'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/records/outreach/feature-message-template-record'
            )
          ).MessageTemplateRecordPage,
      },
      {
        path: 'notifications',
        title: 'Notifications',
        resolve: { page: pageLayout('records/outreach/notifications') },
        loadComponent: async () =>
          (await import('@marketplace/records/outreach/feature-notifications'))
            .NotificationsPage,
      },
      {
        path: 'notifications/:id',
        title: 'Notification',
        resolve: { page: pageLayout('records/outreach/notification-record') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/records/outreach/feature-notification-record'
            )
          ).NotificationRecordPage,
      },
      {
        path: 'conversations',
        title: 'Conversations',
        resolve: { page: pageLayout('records/outreach/conversations') },
        loadComponent: async () =>
          (await import('@marketplace/records/outreach/feature-conversations'))
            .ConversationsPage,
      },
      {
        path: 'conversations/:id',
        title: 'Conversation',
        resolve: { page: pageLayout('records/outreach/conversation-record') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/records/outreach/feature-conversation-record'
            )
          ).ConversationRecordPage,
      },
      {
        path: 'segments',
        title: 'Segments',
        resolve: { page: pageLayout('records/outreach/segments') },
        loadComponent: async () =>
          (await import('@marketplace/records/outreach/feature-segments'))
            .SegmentsPage,
      },
      {
        path: 'segments/:id',
        title: 'Segment',
        resolve: { page: pageLayout('records/outreach/segment-record') },
        loadComponent: async () =>
          (await import('@marketplace/records/outreach/feature-segment-record'))
            .SegmentRecordPage,
      },
      {
        path: 'experiments',
        title: 'Experiments',
        resolve: { page: pageLayout('records/outreach/experiments') },
        loadComponent: async () =>
          (await import('@marketplace/records/outreach/feature-experiments'))
            .ExperimentsPage,
      },
      {
        path: 'experiments/:id',
        title: 'Experiment',
        resolve: { page: pageLayout('records/outreach/experiment-record') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/records/outreach/feature-experiment-record'
            )
          ).ExperimentRecordPage,
      },
      {
        path: 'rewards',
        title: 'Rewards',
        resolve: { page: pageLayout('records/outreach/rewards') },
        loadComponent: async () =>
          (await import('@marketplace/records/outreach/feature-rewards'))
            .RewardsPage,
      },
      {
        path: 'rewards/:id',
        title: 'Reward',
        resolve: { page: pageLayout('records/outreach/reward-record') },
        loadComponent: async () =>
          (await import('@marketplace/records/outreach/feature-reward-record'))
            .RewardRecordPage,
      },
      {
        path: 'goals',
        title: 'Goals',
        resolve: { page: pageLayout('records/outreach/goals') },
        loadComponent: async () =>
          (await import('@marketplace/records/outreach/feature-goals'))
            .GoalsPage,
      },
      {
        path: 'goals/:id',
        title: 'Goal',
        resolve: { page: pageLayout('records/outreach/goal-record') },
        loadComponent: async () =>
          (await import('@marketplace/records/outreach/feature-goal-record'))
            .GoalRecordPage,
      },
    ],
  },
];
