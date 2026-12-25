import { describeKind } from '@marketplace/core/kinds/util';

import type { Incident } from './incident';
import {
  INCIDENT_AREA_OPTIONS,
  INCIDENT_SEVERITY_OPTIONS,
  INCIDENT_STATUSES,
} from './incident-options';

/** Everything the shared views, pages, stores and sources know about incidents. */
export const INCIDENT_KIND = describeKind<Incident>({
  name: 'incident',
  plural: 'incidents',
  label: 'Incident',
  labelMany: 'Incidents',
  icon: 'activity',
  title: 'title',
  sort: '-startedAt',
  search: ['title', 'summary', 'assigneeName'],
  statuses: INCIDENT_STATUSES,
  way: ['open', 'working', 'resolved'],
  look: {
    subtitle: 'assigneeName',
    facts: ['severity', 'area', 'startedAt'],
    text: 'summary',
    moment: 'startedAt',
    highlighted: ['reporterName', 'startedAt'],
  },
  fields: [
    { name: 'title', label: 'What happened', kind: 'text' },
    {
      name: 'severity',
      label: 'How bad',
      kind: 'choice',
      options: INCIDENT_SEVERITY_OPTIONS,
    },
    {
      name: 'area',
      label: 'Area',
      kind: 'choice',
      options: INCIDENT_AREA_OPTIONS,
    },
    {
      name: 'reporterId',
      label: 'Reported by',
      kind: 'reference',
      to: 'user',
      nameField: 'reporterName',
      isOwner: true,
    },
    {
      name: 'assigneeId',
      label: 'Who takes care',
      kind: 'reference',
      optional: true,
      to: 'user',
      nameField: 'assigneeName',
      isOwner: true,
    },
    { name: 'startedAt', label: 'Started', kind: 'date' },
    { name: 'resolvedAt', label: 'Solved', kind: 'date', optional: true },
    {
      name: 'summary',
      label: 'What we know',
      kind: 'long-text',
      optional: true,
    },
  ],
});
