import { describeKind } from '@marketplace/core/kinds/util';

import type { AbuseReport } from './abuse-report';
import {
  ABUSE_REPORT_PRIORITY_OPTIONS,
  ABUSE_REPORT_REASON_OPTIONS,
  ABUSE_REPORT_STATUSES,
  ABUSE_REPORT_SUBJECT_OPTIONS,
} from './abuse-report-options';

/** Everything the shared views, pages, stores and sources know about reports. */
export const ABUSE_REPORT_KIND = describeKind<AbuseReport>({
  name: 'abuse-report',
  plural: 'abuse-reports',
  label: 'Report',
  labelMany: 'Reports',
  icon: 'flag',
  title: 'subjectText',
  sort: '-reportedAt',
  search: ['subjectText', 'description', 'reportedByName', 'decision'],
  statuses: ABUSE_REPORT_STATUSES,
  way: ['open', 'investigating', 'action-taken'],
  look: {
    subtitle: 'reportedByName',
    facts: ['reason', 'priority', 'reportedAt'],
    text: 'description',
    moment: 'reportedAt',
    words: { name: 'description' },
    highlighted: [
      'listingName',
      'reportedUserName',
      'handledByName',
      'decision',
    ],
  },
  fields: [
    { name: 'subjectText', label: 'What is reported', kind: 'text' },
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
      name: 'reportedUserId',
      label: 'Person',
      kind: 'reference',
      optional: true,
      to: 'user',
      nameField: 'reportedUserName',
      isOwner: true,
    },
    {
      name: 'reason',
      label: 'Reason',
      kind: 'choice',
      options: ABUSE_REPORT_REASON_OPTIONS,
    },
    {
      name: 'subject',
      label: 'What it is about',
      kind: 'choice',
      options: ABUSE_REPORT_SUBJECT_OPTIONS,
    },
    { name: 'description', label: 'What happened', kind: 'long-text' },
    {
      name: 'reportedById',
      label: 'Reported by',
      kind: 'reference',
      to: 'user',
      nameField: 'reportedByName',
      isOwner: true,
    },
    {
      name: 'priority',
      label: 'Priority',
      kind: 'choice',
      options: ABUSE_REPORT_PRIORITY_OPTIONS,
      asks: 'never',
    },
    {
      name: 'handledById',
      label: 'Handled by',
      kind: 'reference',
      optional: true,
      to: 'user',
      nameField: 'handledByName',
      isOwner: true,
    },
    {
      name: 'decision',
      label: 'Decision',
      kind: 'long-text',
      optional: true,
      asks: 'never',
    },
    { name: 'reportedAt', label: 'Reported', kind: 'date', system: true },
  ],
});
