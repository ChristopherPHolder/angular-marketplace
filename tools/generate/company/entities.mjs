/** What the people behind the shop work with. What a field can have is explained in ../entities.mjs. */
import {
  choice,
  CITIES,
  coordinates,
  COUNTRIES,
  date,
  flag,
  items,
  list,
  long,
  money,
  number,
  optional,
  past,
  percentage,
  picture,
  pictures,
  reference,
  status,
  system,
  text,
} from '../describe.mjs';

const own = { ...system, ...optional };

/** What a task can be about: one more thing, whatever it is. */
const about = (kinds) => [
  choice('aboutKind', 'About what', kinds, optional),
  text('aboutId', 'About which one', {
    ...optional,
    examples: ['demo:1', 'demo:2'],
  }),
  text('aboutName', 'About', {
    ...own,
    examples: ['A-10401', 'Harbour lamp', 'Eastmere'],
  }),
];

export const COMPANY_ENTITIES = {
  task: {
    plural: 'tasks',
    label: 'Task',
    labelMany: 'Tasks',
    icon: 'check',
    title: 'title',
    sort: 'dueAt',
    search: ['title', 'note', 'aboutName', 'assigneeName'],
    fields: [
      text('title', 'Title', {
        examples: [
          'Read the summer page',
          'Set up the stage',
          'Call somebody back',
          'Check the fire exits',
        ],
      }),
      choice('kind', 'Kind', {
        approve: ['Approval', 'warning'],
        check: ['Check', 'primary'],
        prepare: 'Preparation',
        'follow-up': 'Follow-up',
        maintenance: 'Maintenance',
        other: 'Something else',
      }),
      long('note', 'Note', {
        ...optional,
        examples: [
          'This can wait until Friday.',
          'Ask before you change anything.',
        ],
      }),
      choice('priority', 'Priority', {
        low: 'Low',
        normal: ['Normal', 'primary'],
        high: ['High', 'danger'],
      }),
      reference('assigneeId', 'Who does it', 'user', optional),
      reference('createdById', 'Handed out by', 'user'),
      ...about({
        order: 'Order',
        listing: 'Listing',
        item: 'Item',
        user: 'Person',
        store: 'Store',
        'venue-event': 'Event',
      }),
      items('steps', 'Steps', 'TaskStep', [
        text('text', 'Step', {
          examples: [
            'Read it once',
            'Look at the pictures',
            'Write down what is missing',
          ],
        }),
        flag('done', 'Done'),
      ]),
      date('dueAt', 'Due', { days: [-3, 14] }),
      date('createdAt', 'Handed out', { ...system, days: [-20, -4] }),
      date('finishedAt', 'Finished', { ...own, ...past(3) }),
    ],
    statuses: status(
      ['open', 'Open', 'primary', 'doing done cancelled'],
      ['doing', 'In progress', 'warning', 'waiting done open'],
      ['waiting', 'Waiting', 'neutral', 'doing cancelled'],
      ['done', 'Done', 'success', 'open', false],
      ['cancelled', 'Cancelled', 'neutral'],
    ),
  },

  item: {
    plural: 'items',
    label: 'Item',
    labelMany: 'Items',
    icon: 'package',
    title: 'name',
    sort: 'name',
    search: ['name', 'number', 'barcode', 'brand', 'categoryName'],
    fields: [
      text('name', 'Name', {
        examples: [
          'Comet 3',
          'Orrin workbench',
          'Fennel field kit',
          'Harbour lamp',
        ],
      }),
      text('number', 'Item number', {
        examples: ['N-1001', 'N-1002', 'N-1003'],
      }),
      text('barcode', 'Barcode', {
        ...optional,
        examples: ['2000000010014', '2000000010021'],
      }),
      choice('kind', 'Kind', {
        single: ['Single item', 'primary'],
        set: ['Set', 'success'],
        part: 'Spare part',
      }),
      text('brand', 'Brand', {
        ...optional,
        examples: ['Velmora', 'Tarnwick', 'Quillstone'],
      }),
      long('description', 'Description', {
        ...optional,
        examples: [
          'Made to be repaired.',
          'Everything you need for a weekend outside.',
        ],
      }),
      reference('categoryId', 'Category', 'category'),
      pictures('pictures', 'Pictures'),
      money('price', 'Price', { range: [20, 900] }),
      number('weight', 'Weight', {
        ...optional,
        range: [100, 9000],
        unit: 'gram',
      }),
      list('missing', 'Still missing', {
        ...system,
        examples: ['A description', 'A picture', 'A barcode'],
      }),
      percentage('completeness', 'Complete', { ...system, range: [40, 100] }),
      date('updatedAt', 'Updated', { ...system, ...past(90) }),
    ],
    statuses: status(
      ['draft', 'Draft', 'neutral', 'review'],
      ['review', 'To approve', 'warning', 'approved draft'],
      ['approved', 'Approved', 'success', 'review retired', false],
      ['retired', 'No longer sold', 'neutral', 'draft', false],
    ),
  },

  store: {
    plural: 'stores',
    label: 'Store',
    labelMany: 'Stores',
    icon: 'store',
    title: 'name',
    sort: 'name',
    search: ['name', 'street', 'city', 'services'],
    fields: [
      text('name', 'Name', {
        examples: ['Eastmere store', 'Northfield store', 'Lindenau store'],
      }),
      picture('picture', 'Picture', optional),
      reference('managerId', 'Run by', 'user'),
      text('street', 'Street and number', {
        examples: ['12 Harbour Street', '4 Mill Lane'],
      }),
      text('postalCode', 'Postal code', { examples: ['10200', '44010'] }),
      text('city', 'City', { examples: CITIES }),
      text('country', 'Country', { examples: COUNTRIES }),
      text('phone', 'Phone', { examples: ['+00 555 0151', '+00 555 0152'] }),
      coordinates('coordinates', 'On the map'),
      // The same as `OpeningHours` in toolkit/dates, which knows what to do with them.
      items('hours', 'Opening hours', 'StoreHours', [
        number('weekday', 'Day of the week', { range: [1, 6] }),
        text('opens', 'Opens', { examples: ['09:00', '10:00'] }),
        text('closes', 'Closes', { examples: ['18:00', '19:00'] }),
      ]),
      items('closures', 'Also closed', 'StoreClosure', [
        text('from', 'From', { examples: ['2026-12-24', '2026-01-02'] }),
        text('until', 'Until', {
          ...optional,
          examples: ['2026-12-26', '2026-01-03'],
        }),
        text('reason', 'Why', { examples: ['Holidays', 'Stocktaking'] }),
      ]),
      text('timeZone', 'Time zone', {
        examples: ['Europe/Vienna', 'Europe/Madrid'],
      }),
      list('services', 'What people can do there', {
        examples: ['Pick up orders', 'Return things', 'Repairs', 'Trade in'],
      }),
      number('area', 'Square meters', { range: [60, 900] }),
      long('note', 'Note', {
        ...optional,
        examples: ['The entrance is in the yard.', 'Parking behind the house.'],
      }),
      date('openedAt', 'Open since', { ...optional, ...past(3000) }),
    ],
    statuses: status(
      ['planned', 'Planned', 'primary', 'open closed'],
      ['open', 'Open', 'success', 'on-a-break closed', false],
      ['on-a-break', 'Closed for now', 'warning', 'open closed'],
      ['closed', 'Closed for good', 'neutral'],
    ),
  },

  segment: {
    plural: 'segments',
    label: 'Segment',
    labelMany: 'Segments',
    icon: 'users',
    title: 'name',
    sort: 'name',
    search: ['name', 'description', 'ownerName'],
    fields: [
      text('name', 'Name', {
        examples: ['Regulars', 'Gone quiet', 'New in Eastmere'],
      }),
      long('description', 'What it is for', {
        ...optional,
        examples: [
          'People who hear about new things first.',
          'A small reason to come back.',
        ],
      }),
      choice('match', 'Who belongs to it', {
        all: ['Whoever meets all conditions', 'primary'],
        any: 'Whoever meets one condition',
      }),
      items('conditions', 'Conditions', 'SegmentCondition', [
        text('fact', 'What', {
          examples: ['orders', 'spent', 'daysSinceOrder'],
        }),
        text('compare', 'Compared', { examples: ['at-least', 'at-most'] }),
        text('value', 'With', { examples: ['3', '500', '90'] }),
      ]),
      number('size', 'People in it', { ...system, range: [0, 80] }),
      number('sizeBefore', 'People a month ago', { ...own, range: [0, 80] }),
      reference('ownerId', 'Looked after by', 'user'),
      date('updatedAt', 'Updated', { ...system, ...past(90) }),
    ],
    statuses: status(
      ['draft', 'Draft', 'neutral', 'active archived'],
      ['active', 'In use', 'success', 'paused archived', false],
      ['paused', 'Paused', 'warning', 'active archived'],
      ['archived', 'Archived', 'neutral'],
    ),
  },
};
