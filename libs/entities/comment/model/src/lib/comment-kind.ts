import { describeKind } from '@marketplace/core/kinds/util';

import type { Comment } from './comment';
import { COMMENT_STATUSES } from './comment-options';

/** Everything the shared views, pages, stores and sources know about comments. */
export const COMMENT_KIND = describeKind<Comment>({
  name: 'comment',
  plural: 'comments',
  label: 'Comment',
  labelMany: 'Comments',
  icon: 'message',
  title: 'authorName',
  sort: '-writtenAt',
  search: ['text', 'authorName', 'guideName'],
  statuses: COMMENT_STATUSES,
  look: {
    subtitle: 'guideName',
    facts: ['guideName', 'writtenAt'],
    text: 'text',
    moment: 'writtenAt',
    words: { name: 'text' },
    usual: 'published',
  },
  fields: [
    { name: 'text', label: 'Comment', kind: 'long-text' },
    {
      name: 'authorId',
      label: 'Written by',
      kind: 'reference',
      to: 'user',
      nameField: 'authorName',
      isOwner: true,
    },
    {
      name: 'guideId',
      label: 'About',
      kind: 'reference',
      to: 'guide',
      nameField: 'guideName',
      home: 'discovery/guides/guide',
    },
    { name: 'writtenAt', label: 'Written', kind: 'date', system: true },
  ],
});
