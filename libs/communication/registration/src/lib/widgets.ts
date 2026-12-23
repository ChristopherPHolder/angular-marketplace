// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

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
  'inbox/latest-notifications': () =>
    import('@marketplace/communication/inbox/widget-latest-notifications').then(
      (m) => m.LatestNotificationsWidget,
    ),
  'announcements/announcement-bar': () =>
    import(
      '@marketplace/communication/announcements/widget-announcement-bar'
    ).then((m) => m.AnnouncementBarWidget),
  'help/help-search': () =>
    import('@marketplace/communication/help/widget-help-search').then(
      (m) => m.HelpSearchWidget,
    ),
  'help/suggested-articles': () =>
    import('@marketplace/communication/help/widget-suggested-articles').then(
      (m) => m.SuggestedArticlesWidget,
    ),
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
