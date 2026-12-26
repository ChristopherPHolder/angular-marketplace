import { describeKind } from '@marketplace/core/kinds/util';

import type { Conversation } from './conversation';
import {
  CONVERSATION_KIND_OPTIONS,
  CONVERSATION_STATUSES,
} from './conversation-options';

/** Everything the shared views, pages, stores and sources know about conversations. */
export const CONVERSATION_KIND = describeKind<Conversation>({
  name: 'conversation',
  plural: 'conversations',
  label: 'Conversation',
  labelMany: 'Conversations',
  icon: 'message',
  title: 'subject',
  sort: '-lastMessageAt',
  search: ['subject', 'startedByName', 'withName', 'messages'],
  statuses: CONVERSATION_STATUSES,
  look: {
    subtitle: 'withName',
    facts: ['kind', 'unread', 'lastMessageAt'],
    moment: 'lastMessageAt',
    highlighted: ['unread'],
  },
  fields: [
    { name: 'subject', label: 'About', kind: 'text' },
    {
      name: 'startedById',
      label: 'Started by',
      kind: 'reference',
      to: 'user',
      nameField: 'startedByName',
      isOwner: true,
    },
    {
      name: 'withId',
      label: 'With',
      kind: 'reference',
      to: 'user',
      nameField: 'withName',
    },
    {
      name: 'listingId',
      label: 'Listing',
      kind: 'reference',
      optional: true,
      to: 'listing',
      nameField: 'listingName',
      home: 'listing/details',
    },
    {
      name: 'kind',
      label: 'Kind',
      kind: 'choice',
      options: CONVERSATION_KIND_OPTIONS,
      isInternal: true,
    },
    {
      name: 'messages',
      label: 'Messages',
      kind: 'items',
      fields: [
        { name: 'id', label: 'Id', kind: 'text' },
        {
          name: 'authorId',
          label: 'Written by',
          kind: 'reference',
          to: 'user',
          nameField: 'authorName',
        },
        { name: 'text', label: 'Message', kind: 'long-text' },
        { name: 'sentAt', label: 'Sent', kind: 'date' },
        { name: 'offerId', label: 'Offer', kind: 'text', optional: true },
      ],
    },
    {
      name: 'guest',
      label: 'Guest',
      kind: 'object',
      optional: true,
      asks: 'never',
      fields: [
        { name: 'name', label: 'Name', kind: 'text' },
        { name: 'email', label: 'Email', kind: 'text' },
        { name: 'phone', label: 'Phone', kind: 'text', optional: true },
      ],
    },
    {
      name: 'unread',
      label: 'Unread',
      kind: 'number',
      system: true,
      isInternal: true,
    },
    {
      name: 'lastMessageAt',
      label: 'Last message',
      kind: 'date',
      system: true,
    },
  ],
});
