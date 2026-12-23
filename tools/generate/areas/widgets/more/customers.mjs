/** What the widgets about customers show: who is new, who needs a call, who is drifting away. */
import { collection } from '../../families/collection.mjs';
import { ranking } from '../../families/numbers.mjs';
import { each, only, tally } from '../own/company.mjs';

export default {
  'today/new-customers': collection({
    entity: 'user',
    doc: 'Who joined last.',
    title: 'New customers',
    empty: 'Nobody joined lately',
    sort: '-joinedAt',
    as: 'rows',
  }),
  'timelines/customer-summary': ranking(
    tally({
      entity: 'order',
      by: 'status',
      groups: [
        ['delivered', 'Delivered', 3],
        ['shipped', 'On the way', 2],
        ['returned', 'Sent back', 1],
      ],
      doc: 'What became of what customers ordered.',
      title: 'Orders at a glance',
      what: 'State',
      measure: 'Orders',
      adds: true,
      empty: 'There are no orders yet',
    }),
  ),
  'segments/segment-size': ranking(
    each({
      entity: 'segment',
      name: 'name',
      number: 'size',
      examples: [
        ['Regulars', 62],
        ['New in Eastmere', 34],
        ['Gone quiet', 12],
      ],
      doc: 'How many people each segment holds.',
      title: 'Size of segments',
      what: 'Segment',
      measure: 'People',
      empty: 'There are no segments yet',
    }),
  ),
  'follow-ups/follow-ups-due': only(
    { kind: 'follow-up' },
    {
      entity: 'task',
      doc: 'Who was promised to hear from somebody, the soonest first.',
      title: 'Follow-ups due',
      empty: 'No follow-up is due',
      sort: 'dueAt',
      as: 'list',
    },
  ),
  'win-back/customers-at-risk': only(
    { status: 'active' },
    {
      entity: 'user',
      doc: 'Customers who have not been here for the longest time.',
      title: 'Customers at risk',
      empty: 'Everybody was here lately',
      sort: 'lastSeenAt',
      as: 'compact rows',
    },
  ),
  'key-accounts/key-account-health': collection({
    entity: 'company',
    doc: 'The companies that buy the most attention, and how things stand.',
    title: 'Key accounts',
    empty: 'There are no key accounts',
    sort: '-since',
    as: 'detailed rows',
  }),
  'goodwill/goodwill-this-month': ranking(
    tally({
      entity: 'promotion',
      by: 'kind',
      groups: [
        ['amount', 'Money off', 3],
        ['free-delivery', 'Free delivery', 2],
        ['reward', 'A reward', 1],
      ],
      doc: 'What was given away to make people happy.',
      title: 'Goodwill given',
      what: 'Kind',
      measure: 'Offers',
      adds: true,
      empty: 'Nothing was given away',
    }),
  ),
};
