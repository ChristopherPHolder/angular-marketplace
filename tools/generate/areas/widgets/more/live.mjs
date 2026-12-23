/** What the widgets of live show. */
import { worklist, countdown, tally } from '../../families/company-work.mjs';

export default {
  'home/live-now': worklist({
    entity: 'live-show',
    doc: 'The shows that are running.',
    title: 'Live now',
    empty: 'No show is on',
    status: ['live'],
    as: 'carousel',
  }),
  'shows/next-show': countdown({
    entity: 'live-show',
    doc: 'The time until the next show begins.',
    title: 'Next show',
    empty: 'No show is planned',
    when: ['startsAt'],
    linkLabel: 'Have a look',
    status: ['scheduled'],
  }),
  'replays/best-moments': worklist({
    entity: 'live-show',
    doc: 'The most watched shows of the past.',
    title: 'Best moments',
    empty: 'No replay yet',
    status: ['ended'],
    by: ['-viewers'],
    as: 'grid',
  }),
  'audience/live-vote': worklist({
    entity: 'question',
    doc: 'The questions that wait, the most wanted first.',
    title: 'Questions from the audience',
    empty: 'Nobody has asked yet',
    status: ['open'],
    by: ['-helpful'],
    as: 'list',
  }),
  'results/show-sales': tally({
    entity: 'metric',
    doc: 'What shows brought in, by group.',
    title: 'Show sales',
    empty: 'Nothing was sold',
    by: ['group'],
    part: 'Group',
    value: 'Sales',
    sum: ['value'],
  }),
};
