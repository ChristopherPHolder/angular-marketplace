import { describeKind } from '@marketplace/core/kinds/util';

import type { Task } from './task';
import {
  TASK_ABOUT_KIND_OPTIONS,
  TASK_KIND_OPTIONS,
  TASK_PRIORITY_OPTIONS,
  TASK_STATUSES,
} from './task-options';

/** Everything the shared views, pages, stores and sources know about tasks. */
export const TASK_KIND = describeKind<Task>({
  name: 'task',
  plural: 'tasks',
  label: 'Task',
  labelMany: 'Tasks',
  icon: 'check',
  title: 'title',
  sort: 'dueAt',
  search: ['title', 'note', 'aboutName', 'assigneeName'],
  statuses: TASK_STATUSES,
  way: ['open', 'doing', 'waiting'],
  look: {
    subtitle: 'assigneeName',
    facts: ['kind', 'priority', 'dueAt'],
    text: 'note',
    moment: 'dueAt',
    highlighted: ['aboutName', 'steps'],
  },
  fields: [
    { name: 'title', label: 'Title', kind: 'text' },
    { name: 'kind', label: 'Kind', kind: 'choice', options: TASK_KIND_OPTIONS },
    { name: 'note', label: 'Note', kind: 'long-text', optional: true },
    {
      name: 'priority',
      label: 'Priority',
      kind: 'choice',
      options: TASK_PRIORITY_OPTIONS,
    },
    {
      name: 'assigneeId',
      label: 'Who does it',
      kind: 'reference',
      optional: true,
      to: 'user',
      nameField: 'assigneeName',
      isOwner: true,
    },
    {
      name: 'createdById',
      label: 'Handed out by',
      kind: 'reference',
      to: 'user',
      nameField: 'createdByName',
      isOwner: true,
    },
    {
      name: 'aboutKind',
      label: 'About what',
      kind: 'choice',
      optional: true,
      options: TASK_ABOUT_KIND_OPTIONS,
    },
    { name: 'aboutId', label: 'About which one', kind: 'text', optional: true },
    {
      name: 'aboutName',
      label: 'About',
      kind: 'text',
      optional: true,
      system: true,
    },
    {
      name: 'steps',
      label: 'Steps',
      kind: 'items',
      fields: [
        { name: 'text', label: 'Step', kind: 'text' },
        { name: 'done', label: 'Done', kind: 'flag' },
      ],
    },
    { name: 'dueAt', label: 'Due', kind: 'date' },
    { name: 'createdAt', label: 'Handed out', kind: 'date', system: true },
    {
      name: 'finishedAt',
      label: 'Finished',
      kind: 'date',
      optional: true,
      system: true,
    },
  ],
});
