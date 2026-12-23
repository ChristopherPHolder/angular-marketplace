// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';
import { preset } from '@marketplace/core/widgets/util';

export const loads: WidgetLoads = {
  'messages/contact-seller': () =>
    import('@marketplace/communication/messages/widget-contact-seller').then(
      (m) => m.ContactSellerWidget,
    ),
  'messages/unread-messages': () =>
    import('@marketplace/communication/messages/widget-unread-messages').then(
      (m) => m.UnreadMessagesWidget,
    ),
  'messages/quick-replies': () =>
    import('@marketplace/communication/messages/widget-quick-replies').then(
      (m) => m.QuickRepliesWidget,
    ),
  'inbox/notification-bell': () =>
    import('@marketplace/communication/inbox/widget-notification-bell').then(
      (m) => m.NotificationBellWidget,
    ),
  'inbox/latest-notifications': preset('records/explorer/record-list', {
    kind: 'notification',
    title: 'Latest news for you',
    empty: 'There is nothing new',
    as: 'grid',
    count: 4,
    sort: '-sentAt',
    filters: [],
    whenEmpty: 'say',
  }),
  'announcements/announcement-bar': () =>
    import(
      '@marketplace/communication/announcements/widget-announcement-bar'
    ).then((m) => m.AnnouncementBarWidget),
  'help/help-search': () =>
    import('@marketplace/communication/help/widget-help-search').then(
      (m) => m.HelpSearchWidget,
    ),
  'help/suggested-articles': preset('records/explorer/record-list', {
    kind: 'guide',
    title: 'Read by many',
    empty: 'There are no articles yet',
    as: 'grid',
    count: 3,
    sort: '-views',
    filters: [{ name: 'status', value: 'published' }],
    link: 'communication/help/help-topic',
    whenEmpty: 'hide',
  }),
  'cases/case-status': () =>
    import('@marketplace/communication/cases/widget-case-status').then(
      (m) => m.CaseStatusWidget,
    ),
  'assistant/chat-button': () =>
    import('@marketplace/communication/assistant/widget-chat-button').then(
      (m) => m.ChatButtonWidget,
    ),
  'abuse-reports/report-button': () =>
    import(
      '@marketplace/communication/abuse-reports/widget-report-button'
    ).then((m) => m.ReportButtonWidget),
  'feedback/feedback-prompt': () =>
    import('@marketplace/communication/feedback/widget-feedback-prompt').then(
      (m) => m.FeedbackPromptWidget,
    ),
};
