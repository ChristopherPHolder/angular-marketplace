import { describeKind } from '@marketplace/core/kinds/util';

import type { Notification } from './notification';
import {
  NOTIFICATION_CHANNEL_OPTIONS,
  NOTIFICATION_STATUSES,
  NOTIFICATION_TONE_OPTIONS,
} from './notification-options';

/** Everything the shared views, pages, stores and sources know about notifications. */
export const NOTIFICATION_KIND = describeKind<Notification>({
  name: 'notification',
  plural: 'notifications',
  label: 'Notification',
  labelMany: 'Notifications',
  icon: 'bell',
  title: 'title',
  sort: '-sentAt',
  search: ['title', 'text', 'topic'],
  statuses: NOTIFICATION_STATUSES,
  look: {
    subtitle: 'topic',
    facts: ['tone', 'channel', 'sentAt'],
    text: 'text',
    moment: 'sentAt',
    words: { name: 'text' },
    highlighted: ['recipientName', 'tone'],
  },
  fields: [
    { name: 'title', label: 'Title', kind: 'text' },
    { name: 'text', label: 'Text', kind: 'long-text' },
    {
      name: 'topic',
      label: 'Topic',
      kind: 'text',
      asks: 'never',
      start: 'other',
    },
    {
      name: 'recipientId',
      label: 'For',
      kind: 'reference',
      to: 'user',
      nameField: 'recipientName',
      isOwner: true,
    },
    {
      name: 'tone',
      label: 'Tone',
      kind: 'choice',
      options: NOTIFICATION_TONE_OPTIONS,
    },
    {
      name: 'channel',
      label: 'Sent by',
      kind: 'choice',
      options: NOTIFICATION_CHANNEL_OPTIONS,
    },
    {
      name: 'link',
      label: 'Leads to',
      kind: 'text',
      optional: true,
      asks: 'never',
    },
    {
      name: 'pattern',
      label: 'Text',
      kind: 'record',
      optional: true,
      asks: 'never',
      system: true,
    },
    { name: 'sentAt', label: 'Sent', kind: 'date', system: true },
    {
      name: 'readAt',
      label: 'Read',
      kind: 'date',
      optional: true,
      asks: 'never',
    },
  ],
});
