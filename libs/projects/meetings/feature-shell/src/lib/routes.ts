import { pagesOf } from '@marketplace/core/kinds/feature';
import { MeetingsStore } from '@marketplace/projects/meetings/data-access';
import { DOCUMENT_VIEWS } from '@marketplace/entities/document/ui';

/** Meetings, their notes and what was decided. */
export const routes = pagesOf(
  {
    domain: 'projects/meetings',
    access: 'permission',
    store: MeetingsStore,
    views: DOCUMENT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'meetings',
      title: 'Meetings',
      intro: 'Notes of past meetings and agendas of coming ones.',
    },
    {
      page: 'detail',
      name: 'meeting-record',
      title: 'Meeting record',
    },
    {
      page: 'ask',
      name: 'plan-a-meeting',
      title: 'Plan a meeting',
      intro: 'Set an agenda before you invite anybody.',
      submit: 'Plan the meeting',
      done: 'The meeting is planned.',
      steps: [
        {
          name: 'Meeting',
          schema: {
            fields: [
              {
                name: 'meetingTitle',
                label: 'Meeting title',
                type: 'text',
                required: true,
              },
              { name: 'day', label: 'Day', type: 'date', required: true },
              { name: 'starts', label: 'Starts at', type: 'time' },
              {
                name: 'agenda',
                label: 'Agenda',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'meeting-load',
      title: 'Meeting load',
      intro: 'How many hours go into meetings.',
      notes: [
        {
          heading: 'Without an agenda',
          text: 'If nobody can name the question, send a note instead.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'record-decisions',
      title: 'Record decisions',
      intro: 'Write down what was settled and who acts.',
      submit: 'Save the decisions',
      done: 'They are on record.',
      steps: [
        {
          name: 'Decisions',
          schema: {
            fields: [
              {
                name: 'meetingWas',
                label: 'Meeting it was',
                type: 'text',
                required: true,
              },
              {
                name: 'wasDecided',
                label: 'What was decided',
                type: 'long-text',
                required: true,
              },
              { name: 'whoFollowsUp', label: 'Who follows up', type: 'text' },
            ],
          },
        },
      ],
    },
  ],
);
