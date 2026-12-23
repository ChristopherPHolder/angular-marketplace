/** What people who make a company known work with. What a field can have is explained in ../entities.mjs. */
import {
  choice,
  CITIES,
  COUNTRIES,
  date,
  flag,
  future,
  items,
  list,
  long,
  MADE_UP_MAIL,
  money,
  number,
  optional,
  past,
  rating,
  reference,
  status,
  system,
  text,
} from '../describe.mjs';

const own = { ...system, ...optional };

export const MARKETING_ENTITIES = {
  job: {
    plural: 'jobs',
    label: 'Job',
    labelMany: 'Jobs',
    icon: 'user',
    title: 'title',
    sort: '-publishedAt',
    search: ['title', 'city', 'summary', 'skills'],
    fields: [
      text('title', 'Title', {
        examples: [
          'Warehouse lead',
          'Product designer',
          'Customer care, evenings',
        ],
      }),
      choice('team', 'Team', {
        product: ['Product', 'primary'],
        care: ['Customer care', 'success'],
        logistics: ['Logistics', 'warning'],
        marketing: 'Marketing',
        finance: 'Finance',
        people: 'People',
        stores: 'Stores',
      }),
      choice('kind', 'Kind', {
        'full-time': ['Full-time', 'primary'],
        'part-time': 'Part-time',
        temporary: 'For a while',
        apprenticeship: ['Apprenticeship', 'success'],
      }),
      choice('workplace', 'Where people work', {
        'on-site': 'With us',
        hybrid: 'With us and at home',
        remote: ['From anywhere', 'success'],
      }),
      choice('level', 'Experience', {
        starting: 'Just starting',
        some: 'A few years',
        senior: 'Many years',
      }),
      text('city', 'City', { examples: CITIES }),
      text('country', 'Country', { examples: COUNTRIES }),
      long('summary', 'In short', {
        examples: [
          'You make sure that every parcel leaves on the day it should.',
        ],
      }),
      long('about', 'About the job', {
        examples: ['You lead a team of eight and plan the week with them.'],
      }),
      list('tasks', 'What you do', {
        examples: [
          'Plan the shifts',
          'Keep the shelves in order',
          'Talk to the carriers',
        ],
      }),
      list('skills', 'What you bring', {
        examples: [
          'You like order',
          'You have led people before',
          'You speak two languages',
        ],
      }),
      list('offers', 'What you get', {
        examples: ['30 days off', 'A ticket for the train', 'Time to learn'],
      }),
      money('payFrom', 'Pay from', { range: [2000, 3500] }),
      money('payTo', 'Pay up to', { range: [3600, 6000] }),
      number('hours', 'Hours a week', { range: [16, 40], unit: 'hour' }),
      items('questions', 'What we ask', 'JobQuestion', [
        text('id', 'Technical name', { examples: ['start', 'shifts'] }),
        text('question', 'Question', {
          examples: ['When could you start?', 'Could you work on Saturdays?'],
        }),
        choice('kind', 'Answer', {
          text: 'A few words',
          'yes-no': 'Yes or no',
          number: 'A number',
        }),
        flag('required', 'Has to be answered'),
      ]),
      reference('managerId', 'Who decides', 'user'),
      number('places', 'How many people', { range: [1, 3] }),
      number('applicants', 'Applicants', {
        ...system,
        ...optional,
        range: [0, 40],
      }),
      date('startsAt', 'Starts', { ...optional, ...future(90) }),
      date('publishedAt', 'Published', { ...own, ...past(60) }),
      date('closesAt', 'Apply until', { ...optional, ...future(45) }),
    ],
    statuses: status(
      ['draft', 'Draft', 'neutral', 'open'],
      ['open', 'Open', 'success', 'paused filled closed'],
      ['paused', 'Paused', 'warning', 'open closed'],
      ['filled', 'Filled', 'primary', 'open', false],
      ['closed', 'Closed', 'neutral', 'open', false],
    ),
  },

  'job-application': {
    plural: 'job-applications',
    label: 'Applicant',
    labelMany: 'Applicants',
    icon: 'user',
    title: 'name',
    sort: '-appliedAt',
    search: ['name', 'jobName', 'city'],
    // They told us, not everybody who can search.
    neverFoundBy: ['email', 'phone'],
    fields: [
      reference('jobId', 'Job', 'job'),
      text('name', 'Name', {
        examples: ['Tamsin Marsh', 'Jonah Okafor', 'Yara Reiter'],
      }),
      text('email', 'Email', { examples: MADE_UP_MAIL }),
      text('phone', 'Phone', {
        ...optional,
        examples: ['+00 555 0161', '+00 555 0162'],
      }),
      text('city', 'City', { ...optional, examples: CITIES }),
      long('letter', 'Why this job', {
        ...optional,
        examples: [
          'I have run a small workshop for six years and like it when things are in their place.',
        ],
      }),
      text('profile', 'CV or profile', {
        ...optional,
        examples: ['https://people.invalid/tamsin-marsh'],
      }),
      items('answers', 'Answers', 'ApplicationAnswer', [
        text('question', 'Question', { examples: ['When could you start?'] }),
        text('answer', 'Answer', { examples: ['In March', 'Yes'] }),
      ]),
      choice('source', 'Came from', {
        site: ['Our site', 'primary'],
        friend: ['Somebody who works here', 'success'],
        'job-board': 'A job board',
        fair: 'A fair',
      }),
      items(
        'interviews',
        'Interviews',
        'ApplicationInterview',
        [
          date('at', 'When', future(14)),
          choice('kind', 'How', {
            phone: 'By phone',
            video: 'Video call',
            visit: 'With us',
            trial: 'A day of trying it',
          }),
          reference('withId', 'With', 'user'),
        ],
        optional,
      ),
      items(
        'scores',
        'What we think',
        'ApplicationScore',
        [
          reference('byId', 'By', 'user'),
          text('about', 'About', {
            examples: ['Experience', 'Working together', 'Curiosity'],
          }),
          rating('score', 'Score'),
          text('note', 'Note', {
            ...optional,
            examples: ['Asked good questions'],
          }),
        ],
        optional,
      ),
      text('reason', 'Why not', {
        ...optional,
        examples: ['Somebody with more experience', 'Too far away'],
      }),
      flag('mayKeep', 'May ask again later'),
      date('appliedAt', 'Applied', { ...system, ...past(50) }),
      date('updatedAt', 'Last step', { ...system, ...past(12) }),
      date('deleteAt', 'Will be deleted', { ...system, days: [30, 180] }),
    ],
    statuses: status(
      ['new', 'New', 'primary', 'screening rejected withdrawn'],
      ['screening', 'Being read', 'warning', 'interview rejected withdrawn'],
      [
        'interview',
        'Interview',
        'warning',
        'offer screening rejected withdrawn',
      ],
      ['offer', 'Offer made', 'success', 'hired interview rejected withdrawn'],
      ['hired', 'Hired', 'success'],
      ['rejected', 'Said no', 'neutral', 'screening', false],
      ['withdrawn', 'Changed their mind', 'neutral'],
    ),
  },
};
