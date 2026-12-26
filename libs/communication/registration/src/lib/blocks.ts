// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaBlocks } from '@marketplace/core/areas/util';

export const blocks: AreaBlocks = {
  modules: [
    {
      name: 'communication/messages',
      label: 'Messages',
      area: 'communication',
      about: 'Buyers and sellers talking.',
    },
    {
      name: 'communication/inbox',
      label: 'Inbox',
      area: 'communication',
      about: 'What the market has to say.',
      isAlwaysOn: true,
    },
    {
      name: 'communication/announcements',
      label: 'Announcements',
      area: 'communication',
      about: 'News for everyone.',
    },
    {
      name: 'communication/help',
      label: 'Help',
      area: 'communication',
      about: 'Answers without waiting.',
    },
    {
      name: 'communication/cases',
      label: 'Cases',
      area: 'communication',
      about: 'When somebody needs a person.',
      uses: ['communication/help'],
    },
    {
      name: 'communication/assistant',
      label: 'Assistant',
      area: 'communication',
      about: 'Quick answers by a machine.',
      uses: ['communication/help', 'communication/cases'],
    },
    {
      name: 'communication/abuse-reports',
      label: 'Abuse reports',
      area: 'communication',
      about: 'Saying that something is wrong.',
    },
    {
      name: 'communication/feedback',
      label: 'Feedback',
      area: 'communication',
      about: 'What people think of the market.',
    },
  ],
  pages: [
    {
      name: 'communication/messages/conversations',
      label: 'Conversations',
      module: 'communication/messages',
      path: 'communication/messages',
      kind: 'personal',
    },
    {
      name: 'communication/messages/conversation',
      label: 'Conversation',
      module: 'communication/messages',
      path: 'communication/messages/conversation',
      about: 'conversations',
      kind: 'personal',
    },
    {
      name: 'communication/messages/blocked-people',
      label: 'Blocked people',
      module: 'communication/messages',
      path: 'communication/messages/blocked-people',
      kind: 'personal',
    },
    {
      name: 'communication/inbox/notifications',
      label: 'Notifications',
      module: 'communication/inbox',
      path: 'communication/inbox',
      kind: 'personal',
    },
    {
      name: 'communication/announcements/announcements',
      label: 'Announcements',
      module: 'communication/announcements',
      path: 'communication/announcements',
      kind: 'personal',
    },
    {
      name: 'communication/help/help-home',
      label: 'Help home',
      module: 'communication/help',
      path: 'communication/help',
      kind: 'personal',
    },
    {
      name: 'communication/help/help-topic',
      label: 'Help topic',
      module: 'communication/help',
      path: 'communication/help/help-topic',
      about: 'guides',
      kind: 'personal',
    },
    {
      name: 'communication/help/help-article',
      label: 'Help article',
      module: 'communication/help',
      path: 'communication/help/help-article',
      about: 'guides',
      kind: 'personal',
    },
    {
      name: 'communication/cases/contact-us',
      label: 'Contact us',
      module: 'communication/cases',
      path: 'communication/cases',
      kind: 'personal',
    },
    {
      name: 'communication/cases/my-cases',
      label: 'My cases',
      module: 'communication/cases',
      path: 'communication/cases/my-cases',
      kind: 'personal',
    },
    {
      name: 'communication/cases/case',
      label: 'Case',
      module: 'communication/cases',
      path: 'communication/cases/case',
      about: 'cases',
      kind: 'personal',
    },
    {
      name: 'communication/assistant/assistant',
      label: 'Assistant',
      module: 'communication/assistant',
      path: 'communication/assistant',
      kind: 'personal',
    },
    {
      name: 'communication/abuse-reports/report-a-listing',
      label: 'Report a listing',
      module: 'communication/abuse-reports',
      path: 'communication/abuse-reports',
      kind: 'personal',
    },
    {
      name: 'communication/abuse-reports/report-a-person',
      label: 'Report a person',
      module: 'communication/abuse-reports',
      path: 'communication/abuse-reports/report-a-person',
      kind: 'personal',
    },
    {
      name: 'communication/feedback/give-feedback',
      label: 'Give feedback',
      module: 'communication/feedback',
      path: 'communication/feedback',
      kind: 'personal',
    },
  ],
  widgets: [
    {
      name: 'communication/messages/contact-seller',
      label: 'Contact seller',
      module: 'communication/messages',
      designs: ['form', 'chat', 'phone-number'],
    },
    {
      name: 'communication/messages/unread-messages',
      label: 'Unread messages',
      module: 'communication/messages',
      designs: ['button', 'compact'],
    },
    {
      name: 'communication/messages/quick-replies',
      label: 'Quick replies',
      module: 'communication/messages',
    },
    {
      name: 'communication/inbox/notification-bell',
      label: 'Notification bell',
      module: 'communication/inbox',
      designs: ['button', 'compact'],
    },
    {
      name: 'communication/inbox/latest-notifications',
      label: 'Latest notifications',
      module: 'communication/inbox',
      like: 'records/explorer/record-list',
    },
    {
      name: 'communication/announcements/announcement-bar',
      label: 'Announcement bar',
      module: 'communication/announcements',
    },
    {
      name: 'communication/help/help-search',
      label: 'Help search',
      module: 'communication/help',
    },
    {
      name: 'communication/help/suggested-articles',
      label: 'Suggested articles',
      module: 'communication/help',
      like: 'records/explorer/record-list',
    },
    {
      name: 'communication/cases/case-status',
      label: 'Case status',
      module: 'communication/cases',
    },
    {
      name: 'communication/assistant/chat-button',
      label: 'Chat button',
      module: 'communication/assistant',
    },
    {
      name: 'communication/abuse-reports/report-button',
      label: 'Report button',
      module: 'communication/abuse-reports',
    },
    {
      name: 'communication/feedback/feedback-prompt',
      label: 'Feedback prompt',
      module: 'communication/feedback',
    },
  ],
  widgetSettings: {
    'communication/messages/contact-seller': () =>
      import('@marketplace/communication/messages/widget-contact-seller').then(
        (m) => m.contactSellerSettings,
      ),
    'communication/messages/unread-messages': () =>
      import('@marketplace/communication/messages/widget-unread-messages').then(
        (m) => m.unreadMessagesSettings,
      ),
    'communication/messages/quick-replies': () =>
      import('@marketplace/communication/messages/widget-quick-replies').then(
        (m) => m.quickRepliesSettings,
      ),
    'communication/inbox/notification-bell': () =>
      import('@marketplace/communication/inbox/widget-notification-bell').then(
        (m) => m.notificationBellSettings,
      ),
    'communication/announcements/announcement-bar': () =>
      import(
        '@marketplace/communication/announcements/widget-announcement-bar'
      ).then((m) => m.announcementBarSettings),
    'communication/help/help-search': () =>
      import('@marketplace/communication/help/widget-help-search').then(
        (m) => m.helpSearchSettings,
      ),
    'communication/cases/case-status': () =>
      import('@marketplace/communication/cases/widget-case-status').then(
        (m) => m.caseStatusSettings,
      ),
    'communication/assistant/chat-button': () =>
      import('@marketplace/communication/assistant/widget-chat-button').then(
        (m) => m.chatButtonSettings,
      ),
    'communication/abuse-reports/report-button': () =>
      import(
        '@marketplace/communication/abuse-reports/widget-report-button'
      ).then((m) => m.reportButtonSettings),
    'communication/feedback/feedback-prompt': () =>
      import('@marketplace/communication/feedback/widget-feedback-prompt').then(
        (m) => m.feedbackPromptSettings,
      ),
  },
};
