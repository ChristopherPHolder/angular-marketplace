import { describeKind } from '@marketplace/core/kinds/util';

import type { JobApplication } from './job-application';
import {
  APPLICATION_INTERVIEW_KIND_OPTIONS,
  JOB_APPLICATION_SOURCE_OPTIONS,
  JOB_APPLICATION_STATUSES,
} from './job-application-options';

/** Everything the shared views, pages, stores and sources know about applicants. */
export const JOB_APPLICATION_KIND = describeKind<JobApplication>({
  name: 'job-application',
  plural: 'job-applications',
  label: 'Applicant',
  labelMany: 'Applicants',
  icon: 'user',
  title: 'name',
  sort: '-appliedAt',
  search: ['name', 'jobName', 'city'],
  statuses: JOB_APPLICATION_STATUSES,
  way: ['new', 'screening', 'interview', 'offer', 'hired'],
  look: {
    subtitle: 'jobName',
    facts: ['source', 'city', 'appliedAt'],
    text: 'letter',
    moment: 'appliedAt',
    highlighted: ['scores'],
  },
  fields: [
    {
      name: 'jobId',
      label: 'Job',
      kind: 'reference',
      to: 'job',
      nameField: 'jobName',
    },
    { name: 'name', label: 'Name', kind: 'text' },
    { name: 'email', label: 'Email', kind: 'text', asks: 'email' },
    {
      name: 'phone',
      label: 'Phone',
      kind: 'text',
      optional: true,
      asks: 'phone',
    },
    { name: 'city', label: 'City', kind: 'text', optional: true },
    {
      name: 'letter',
      label: 'Why this job',
      kind: 'long-text',
      optional: true,
    },
    { name: 'profile', label: 'CV or profile', kind: 'text', optional: true },
    {
      name: 'answers',
      label: 'Answers',
      kind: 'items',
      fields: [
        { name: 'question', label: 'Question', kind: 'text' },
        { name: 'answer', label: 'Answer', kind: 'text' },
      ],
    },
    {
      name: 'source',
      label: 'Came from',
      kind: 'choice',
      options: JOB_APPLICATION_SOURCE_OPTIONS,
    },
    {
      name: 'interviews',
      label: 'Interviews',
      kind: 'items',
      optional: true,
      fields: [
        { name: 'at', label: 'When', kind: 'date' },
        {
          name: 'kind',
          label: 'How',
          kind: 'choice',
          options: APPLICATION_INTERVIEW_KIND_OPTIONS,
        },
        {
          name: 'withId',
          label: 'With',
          kind: 'reference',
          to: 'user',
          nameField: 'withName',
        },
      ],
    },
    {
      name: 'scores',
      label: 'What we think',
      kind: 'items',
      optional: true,
      fields: [
        {
          name: 'byId',
          label: 'By',
          kind: 'reference',
          to: 'user',
          nameField: 'byName',
        },
        { name: 'about', label: 'About', kind: 'text' },
        { name: 'score', label: 'Score', kind: 'rating' },
        { name: 'note', label: 'Note', kind: 'text', optional: true },
      ],
    },
    { name: 'reason', label: 'Why not', kind: 'text', optional: true },
    { name: 'mayKeep', label: 'May ask again later', kind: 'flag' },
    { name: 'appliedAt', label: 'Applied', kind: 'date', system: true },
    { name: 'updatedAt', label: 'Last step', kind: 'date', system: true },
    { name: 'deleteAt', label: 'Will be deleted', kind: 'date', system: true },
  ],
});
