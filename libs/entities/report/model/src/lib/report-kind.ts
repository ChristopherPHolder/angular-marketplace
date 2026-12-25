import { describeKind } from '@marketplace/core/kinds/util';

import type { Report } from './report';
import {
  REPORT_SCHEDULE_OPTIONS,
  REPORT_STATUSES,
  REPORT_TOPIC_OPTIONS,
} from './report-options';

/** Everything the shared views, pages, stores and sources know about reports. */
export const REPORT_KIND = describeKind<Report>({
  name: 'report',
  plural: 'reports',
  label: 'Report',
  labelMany: 'Reports',
  icon: 'chart',
  title: 'title',
  sort: 'title',
  search: ['title', 'summary', 'ownerName'],
  statuses: REPORT_STATUSES,
  look: {
    subtitle: 'ownerName',
    facts: ['topic', 'schedule', 'lastRunAt'],
    text: 'summary',
    highlighted: ['rows'],
  },
  fields: [
    { name: 'title', label: 'Title', kind: 'text' },
    {
      name: 'topic',
      label: 'Topic',
      kind: 'choice',
      options: REPORT_TOPIC_OPTIONS,
    },
    {
      name: 'schedule',
      label: 'Made',
      kind: 'choice',
      options: REPORT_SCHEDULE_OPTIONS,
    },
    {
      name: 'ownerId',
      label: 'Looked after by',
      kind: 'reference',
      to: 'user',
      nameField: 'ownerName',
      isOwner: true,
    },
    {
      name: 'summary',
      label: 'What it shows',
      kind: 'long-text',
      optional: true,
    },
    { name: 'rows', label: 'Rows', kind: 'number', system: true },
    {
      name: 'lastRunAt',
      label: 'Last made',
      kind: 'date',
      optional: true,
      system: true,
    },
  ],
});
