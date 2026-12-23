import {
  FormStep,
  FormValues,
  cellsOf,
  rowOf,
} from '@marketplace/core/forms/util';
import type { RowColumn } from '@marketplace/core/forms/util';
import {
  JOB_KIND_OPTIONS,
  JOB_LEVEL_OPTIONS,
  JOB_QUESTION_KIND_OPTIONS,
  JOB_TEAM_OPTIONS,
  JOB_WORKPLACE_OPTIONS,
  Job,
  JobDraft,
  JobQuestion,
} from '@marketplace/entities/job/model';

const LINE: readonly RowColumn[] = [
  { name: 'text', label: 'In a sentence', type: 'text', required: true },
];

const QUESTION: readonly RowColumn[] = [
  { name: 'question', label: 'Question', type: 'text', required: true },
  {
    name: 'kind',
    label: 'Answer',
    type: 'text',
    required: true,
    options: JOB_QUESTION_KIND_OPTIONS,
  },
  { name: 'required', label: 'Has to be answered', type: 'yes-no' },
];

/** What a job needs before people can find it. */
export const JOB_STEPS: readonly FormStep[] = [
  {
    name: 'The job',
    schema: {
      fields: [
        {
          name: 'title',
          label: 'What it is called',
          type: 'text',
          required: true,
          max: 80,
          help: 'What people would search for, not what it says on the door.',
        },
        {
          name: 'team',
          label: 'Team',
          type: 'choice',
          required: true,
          options: JOB_TEAM_OPTIONS,
        },
        {
          name: 'kind',
          label: 'How much',
          type: 'choice',
          required: true,
          options: JOB_KIND_OPTIONS,
        },
        {
          name: 'level',
          label: 'Experience',
          type: 'choice',
          required: true,
          options: JOB_LEVEL_OPTIONS,
        },
        {
          name: 'workplace',
          label: 'Where people work',
          type: 'choice',
          required: true,
          options: JOB_WORKPLACE_OPTIONS,
        },
        { name: 'city', label: 'City', type: 'text', required: true },
        { name: 'country', label: 'Country', type: 'text', required: true },
      ],
    },
  },
  {
    name: 'What people do',
    schema: {
      fields: [
        {
          name: 'summary',
          label: 'In a sentence',
          type: 'text',
          required: true,
          max: 160,
        },
        {
          name: 'about',
          label: 'About the job',
          type: 'long-text',
          required: true,
        },
        {
          name: 'tasks',
          label: 'What you do',
          type: 'rows',
          columns: LINE,
          most: 8,
        },
        {
          name: 'skills',
          label: 'What you bring',
          type: 'rows',
          columns: LINE,
          most: 6,
          help: 'Only what somebody really needs. A long list keeps good people away.',
        },
      ],
    },
  },
  {
    name: 'What people get',
    schema: {
      fields: [
        {
          name: 'payFrom',
          label: 'Pay from, a month',
          type: 'number',
          required: true,
          min: 0,
        },
        {
          name: 'payTo',
          label: 'Pay up to, a month',
          type: 'number',
          required: true,
          min: 0,
        },
        {
          name: 'hours',
          label: 'Hours a week',
          type: 'number',
          required: true,
          min: 1,
          max: 60,
        },
        {
          name: 'offers',
          label: 'What you get',
          type: 'rows',
          columns: LINE,
          most: 8,
        },
        { name: 'startsAt', label: 'Starts', type: 'date' },
      ],
    },
  },
  {
    name: 'Applying',
    schema: {
      fields: [
        {
          name: 'places',
          label: 'How many people',
          type: 'number',
          required: true,
          min: 1,
        },
        {
          name: 'closesAt',
          label: 'The last day to apply',
          type: 'date',
          help: 'Leave it empty to look until you have found somebody.',
        },
        {
          name: 'questions',
          label: 'What you ask',
          type: 'rows',
          columns: QUESTION,
          most: 5,
          help: 'Everybody is asked for a name, an address and a few sentences already.',
        },
      ],
    },
  },
];

/** What the form starts with, for a job that is there already. */
export function toJobForm(job: Job): FormValues {
  const { startsAt, closesAt, questions } = job;
  return {
    ...job,
    tasks: job.tasks.map((line) => rowOf([line])),
    skills: job.skills.map((line) => rowOf([line])),
    offers: job.offers.map((line) => rowOf([line])),
    payFrom: job.payFrom.amount,
    payTo: job.payTo.amount,
    startsAt: startsAt?.slice(0, 10) ?? '',
    closesAt: closesAt?.slice(0, 10) ?? '',
    questions: questions.map(({ question, kind, required }) =>
      rowOf([question, kind, required ? 'yes' : '']),
    ),
  };
}

/** What is kept. Questions that were there keep their names, so answers still fit. */
export function jobDraftOf(
  answers: FormValues,
  {
    currency,
    managerId,
    known = [],
  }: {
    readonly currency: string;
    readonly managerId: string;
    readonly known?: readonly JobQuestion[];
  },
): JobDraft {
  const text = (name: string) => String(answers[name] ?? '').trim();
  const number = (name: string) => Number(answers[name] ?? 0);
  const lines = (name: string) =>
    rowsIn(answers[name]).map((row) => cellsOf(row, LINE)[0]);
  // A day counts until its end.
  const day = (name: string, time: string) =>
    text(name) ? `${text(name)}T${time}Z` : undefined;
  return {
    title: text('title'),
    team: text('team') as JobDraft['team'],
    kind: text('kind') as JobDraft['kind'],
    level: text('level') as JobDraft['level'],
    workplace: text('workplace') as JobDraft['workplace'],
    city: text('city'),
    country: text('country'),
    summary: text('summary'),
    about: text('about'),
    tasks: lines('tasks'),
    skills: lines('skills'),
    offers: lines('offers'),
    payFrom: { amount: number('payFrom'), currency },
    payTo: { amount: number('payTo'), currency },
    hours: number('hours'),
    places: number('places'),
    startsAt: day('startsAt', '00:00:00'),
    closesAt: day('closesAt', '23:59:59'),
    managerId,
    questions: rowsIn(answers['questions']).map((row, index) => {
      const [question, kind, required] = cellsOf(row, QUESTION);
      return {
        id:
          known.find((one) => one.question === question)?.id ??
          `asked-${index + 1}-${question
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .slice(0, 24)}`,
        question,
        kind: (kind || 'text') as JobQuestion['kind'],
        required: required === 'yes',
      };
    }),
  };
}

const rowsIn = (value: unknown): readonly string[] =>
  Array.isArray(value) ? value.map(String).filter((row) => row.trim()) : [];
