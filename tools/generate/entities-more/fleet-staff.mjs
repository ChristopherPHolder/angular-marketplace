/** The vehicles and the people who run the company: rounds, stores, working hours, learning and repairs. */
import {
  choice,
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
  rating,
  reference,
  status,
  system,
  text,
} from '../describe.mjs';

const minutes = { unit: 'minute' };

export default {
  vehicle: {
    plural: 'vehicles',
    label: 'Vehicle',
    labelMany: 'Vehicles',
    icon: 'truck',
    title: 'name',
    sort: 'name',
    search: ['name', 'plate', 'note'],
    fields: [
      text('name', 'Name', {
        examples: ['Van 1', 'Box truck 2', 'Cargo bike 3'],
      }),
      text('plate', 'Plate', { examples: ['XA 1024', 'XB 7730'] }),
      choice('kind', 'Kind', {
        van: ['Van', 'primary'],
        truck: 'Truck',
        bike: ['Cargo bike', 'success'],
        car: 'Car',
        trailer: 'Trailer',
      }),
      number('payload', 'Carries', { range: [80, 3500], unit: 'kilogram' }),
      number('kilometres', 'Driven', {
        range: [500, 240000],
        unit: 'kilometer',
      }),
      date('inspectionDueAt', 'Inspection due', { days: [-20, 360] }),
      flag('electric', 'Electric'),
      long('note', 'Note', {
        ...optional,
        examples: ['The side door sticks.', 'Charge it overnight.'],
      }),
    ],
    statuses: status(
      ['ready', 'Ready', 'success', 'on-the-road workshop retired'],
      ['on-the-road', 'On the road', 'primary', 'ready workshop'],
      ['workshop', 'In the workshop', 'warning', 'ready retired'],
      ['retired', 'Retired', 'neutral'],
    ),
  },

  route: {
    plural: 'routes',
    label: 'Round',
    labelMany: 'Rounds',
    icon: 'map-pin',
    title: 'name',
    sort: '-startsAt',
    search: ['name', 'vehicleName', 'userName'],
    fields: [
      text('name', 'Name', {
        examples: ['Morning round north', 'Harbour round', 'Late pickups'],
      }),
      reference('vehicleId', 'Vehicle', 'vehicle', optional),
      reference('userId', 'Driver', 'user', optional),
      date('startsAt', 'Leaves', { days: [-10, 10] }),
      number('distance', 'Distance', { range: [4, 180], unit: 'kilometer' }),
      items('stops', 'Stops', 'RouteStop', [
        text('address', 'Address', {
          examples: ['12 Harbour Street', '4 Mill Lane'],
        }),
        choice('task', 'What to do', {
          deliver: ['Deliver', 'primary'],
          collect: 'Collect',
        }),
        flag('done', 'Done'),
      ]),
    ],
    statuses: status(
      ['planned', 'Planned', 'neutral', 'driving cancelled'],
      ['driving', 'Under way', 'primary', 'finished cancelled'],
      ['finished', 'Finished', 'success'],
      ['cancelled', 'Cancelled', 'neutral'],
    ),
  },

  'delivery-area': {
    plural: 'delivery-areas',
    label: 'Delivery area',
    labelMany: 'Delivery areas',
    icon: 'globe',
    title: 'name',
    sort: 'name',
    search: ['name', 'postalCodes'],
    count: 40,
    fields: [
      text('name', 'Name', {
        examples: ['Old town', 'Harbour district', 'Northern villages'],
      }),
      list('postalCodes', 'Postal codes', { examples: ['10200', '10210'] }),
      money('fee', 'Delivery fee', { range: [3, 25] }),
      money('freeFrom', 'Free from', { ...optional, range: [50, 200] }),
      number('leadDays', 'Arrives after', { range: [1, 6], unit: 'day' }),
      list('weekdays', 'Delivery days', {
        examples: ['Monday', 'Wednesday', 'Friday'],
      }),
      flag('sameDay', 'Same day possible'),
    ],
    statuses: status(
      ['active', 'Served', 'success', 'paused', false],
      ['paused', 'Paused', 'warning', 'active'],
    ),
  },

  till: {
    plural: 'tills',
    label: 'Till',
    labelMany: 'Tills',
    icon: 'wallet',
    title: 'name',
    sort: 'name',
    search: ['name', 'storeName', 'userName'],
    fields: [
      text('name', 'Name', {
        examples: ['Front counter', 'Second counter', 'Market stall'],
      }),
      reference('storeId', 'Store', 'store'),
      reference('userId', 'Who is at it', 'user', optional),
      money('float', 'Change at the start', { range: [50, 300] }),
      money('expected', 'Should be in it', { range: [300, 2000] }),
      money('counted', 'Counted', { ...optional, range: [300, 2000] }),
      number('sales', 'Sales today', { ...system, range: [0, 90] }),
      date('openedAt', 'Opened', { ...optional, ...past(2) }),
      long('note', 'Note', {
        ...optional,
        examples: ['Short of small coins.', 'A voucher is in the drawer.'],
      }),
    ],
    statuses: status(
      ['closed', 'Closed', 'neutral', 'open', false],
      ['open', 'Open', 'success', 'closed'],
    ),
  },

  shift: {
    plural: 'shifts',
    label: 'Shift',
    labelMany: 'Shifts',
    icon: 'calendar',
    title: 'work',
    sort: 'startsAt',
    search: ['work', 'userName', 'storeName', 'note'],
    fields: [
      text('work', 'What for', {
        examples: ['Early shift', 'Late shift', 'Doors open'],
      }),
      choice('team', 'Team', {
        counter: ['Counter', 'primary'],
        entrance: ['Entrance', 'success'],
        stage: ['Stage', 'warning'],
        service: 'Food and drinks',
        office: 'Office',
      }),
      reference('userId', 'Who works', 'user', optional),
      reference('storeId', 'Store', 'store', optional),
      date('startsAt', 'Starts', { days: [1, 14] }),
      date('endsAt', 'Ends', { days: [15, 15] }),
      number('breakMinutes', 'Break', { range: [30, 60], ...minutes }),
      long('note', 'Note', {
        ...optional,
        examples: [
          'The keys are at the gate.',
          'Swap with me? I have a wedding.',
        ],
      }),
    ],
    statuses: status(
      ['open', 'Nobody yet', 'warning', 'planned cancelled'],
      ['planned', 'Planned', 'primary', 'confirmed offered open cancelled'],
      ['confirmed', 'Confirmed', 'success', 'done offered cancelled'],
      ['offered', 'To swap', 'warning', 'planned confirmed cancelled'],
      ['done', 'Done', 'neutral'],
      ['cancelled', 'Cancelled', 'neutral'],
    ),
  },

  'time-entry': {
    plural: 'time-entries',
    label: 'Time entry',
    labelMany: 'Time entries',
    icon: 'activity',
    title: 'work',
    sort: '-startedAt',
    search: ['work', 'userName', 'note'],
    fields: [
      text('work', 'Worked on', {
        examples: ['Counter', 'Packing orders', 'Stock count'],
      }),
      reference('userId', 'Who', 'user'),
      date('startedAt', 'Clocked in', past(14)),
      date('endedAt', 'Clocked out', { ...optional, ...past(14) }),
      number('breakMinutes', 'Break', { range: [0, 45], ...minutes }),
      choice('source', 'Recorded by', {
        clock: 'Time clock',
        phone: ['Phone', 'primary'],
        hand: ['By hand', 'warning'],
      }),
      long('note', 'Note', {
        ...optional,
        examples: ['Forgot to clock out.', 'Stayed for a late delivery.'],
      }),
    ],
    statuses: status(
      ['running', 'Running', 'primary', 'recorded'],
      ['recorded', 'To approve', 'warning', 'approved rejected'],
      ['approved', 'Approved', 'success'],
      ['rejected', 'Sent back', 'danger', 'recorded'],
    ),
  },

  absence: {
    plural: 'absences',
    label: 'Absence',
    labelMany: 'Absences',
    icon: 'calendar',
    title: 'summary',
    sort: '-from',
    search: ['summary', 'userName', 'note'],
    fields: [
      text('summary', 'In short', {
        examples: ['Summer holiday', 'Flu', 'Moving house'],
      }),
      reference('userId', 'Who', 'user'),
      choice('kind', 'Kind', {
        holiday: ['Holiday', 'success'],
        sick: ['Sick', 'warning'],
        training: ['Training', 'primary'],
        parental: 'Parental leave',
        unpaid: 'Unpaid',
      }),
      date('from', 'First day', { days: [1, 30] }),
      date('until', 'Last day', { days: [31, 40] }),
      flag('halfDay', 'Half a day'),
      reference('standInId', 'Stands in', 'user', optional),
      long('note', 'Note', {
        ...optional,
        examples: [
          'I can be reached in an emergency.',
          'The doctor’s note follows.',
        ],
      }),
    ],
    statuses: status(
      ['asked', 'Asked for', 'warning', 'approved declined withdrawn'],
      ['approved', 'Approved', 'success', 'withdrawn'],
      ['declined', 'Declined', 'danger'],
      ['withdrawn', 'Withdrawn', 'neutral'],
    ),
  },

  training: {
    plural: 'trainings',
    label: 'Training',
    labelMany: 'Trainings',
    icon: 'shield',
    title: 'title',
    sort: 'dueAt',
    search: ['title', 'userName', 'trainer'],
    fields: [
      text('title', 'Title', {
        examples: ['Fire safety', 'First aid', 'At the till'],
      }),
      reference('userId', 'Who', 'user'),
      choice('topic', 'Topic', {
        safety: ['Safety', 'warning'],
        sales: ['Sales', 'primary'],
        driving: 'Driving',
        law: 'Rules and law',
      }),
      text('trainer', 'Held by', {
        ...optional,
        examples: ['Ada Field', 'Harbour Academy'],
      }),
      picture('picture', 'Picture', optional),
      number('hours', 'Takes', { range: [1, 16], unit: 'hour' }),
      flag('required', 'Required'),
      date('dueAt', 'Due', { days: [-30, 90] }),
      date('passedAt', 'Passed', { ...optional, ...past(300) }),
      number('validMonths', 'Valid for', { range: [6, 36], unit: 'month' }),
    ],
    statuses: status(
      ['open', 'To do', 'warning', 'booked passed'],
      ['booked', 'Booked', 'primary', 'passed open'],
      ['passed', 'Passed', 'success', 'open', false],
    ),
  },

  repair: {
    plural: 'repairs',
    label: 'Repair',
    labelMany: 'Repairs',
    icon: 'settings',
    title: 'fault',
    sort: '-receivedAt',
    search: ['fault', 'userName', 'itemName', 'diagnosis'],
    fields: [
      text('fault', 'What is wrong', {
        examples: ['Does not switch on', 'Loose chain', 'Cracked screen'],
      }),
      reference('userId', 'Customer', 'user'),
      reference('itemId', 'Item', 'item', optional),
      long('diagnosis', 'What we found', {
        ...optional,
        examples: ['The cable is broken.', 'A part has to be ordered.'],
      }),
      money('estimate', 'Estimate', { ...optional, range: [10, 400] }),
      money('cost', 'To pay', { ...optional, range: [10, 400] }),
      flag('warranty', 'Under warranty'),
      number('minutesWorked', 'Worked', {
        ...system,
        range: [0, 300],
        ...minutes,
      }),
      date('receivedAt', 'Received', { ...system, ...past(60) }),
      date('promisedAt', 'Promised for', { days: [1, 21] }),
    ],
    statuses: status(
      ['received', 'Received', 'neutral', 'diagnosed cancelled'],
      ['diagnosed', 'Waiting for a yes', 'warning', 'working cancelled'],
      ['working', 'In work', 'primary', 'ready cancelled'],
      ['ready', 'Ready to collect', 'success', 'returned'],
      ['returned', 'Returned', 'neutral'],
      ['cancelled', 'Cancelled', 'neutral'],
    ),
  },

  course: {
    plural: 'courses',
    label: 'Course',
    labelMany: 'Courses',
    icon: 'play',
    title: 'title',
    sort: 'title',
    search: ['title', 'summary', 'userName'],
    count: 40,
    fields: [
      text('title', 'Title', {
        examples: [
          'Good pictures of goods',
          'Repairing bicycles',
          'Spotting fakes',
        ],
      }),
      long('summary', 'About', {
        examples: [
          'Short lessons with something to try at once.',
          'What people with ten years of practice wish they had known.',
        ],
      }),
      reference('userId', 'Taught by', 'user'),
      picture('cover', 'Cover', optional),
      choice('level', 'Level', {
        starter: ['Starter', 'success'],
        advanced: ['Advanced', 'warning'],
        everyone: 'Everyone',
      }),
      money('price', 'Price', { range: [0, 120] }),
      items('lessons', 'Lessons', 'CourseLesson', [
        text('title', 'Title', {
          examples: ['Before you start', 'The first try'],
        }),
        number('minutes', 'Length', { range: [3, 25], ...minutes }),
      ]),
      rating('rating', 'Rating', { ...system, ...optional, range: [3, 5] }),
      number('learners', 'Learners', { ...system, range: [0, 800] }),
      date('publishedAt', 'Published', {
        ...system,
        ...optional,
        ...past(500),
      }),
    ],
    statuses: status(
      ['draft', 'Being written', 'neutral', 'published archived'],
      ['published', 'Published', 'success', 'archived', false],
      ['archived', 'Archived', 'neutral', 'published', false],
    ),
  },

  'course-progress': {
    plural: 'course-progresses',
    label: 'Progress in a course',
    labelMany: 'Progress in courses',
    icon: 'chart',
    title: '{courseName}: {userName}',
    sort: '-seenAt',
    search: ['courseName', 'userName'],
    fields: [
      reference('courseId', 'Course', 'course'),
      reference('userId', 'Learner', 'user'),
      number('lessonsDone', 'Lessons done', { range: [0, 6] }),
      number('lessons', 'Lessons', { range: [6, 12] }),
      percentage('score', 'Quiz result', { ...optional, range: [40, 100] }),
      number('minutesSpent', 'Time spent', { range: [0, 300], ...minutes }),
      date('startedAt', 'Started', { ...system, ...past(200) }),
      date('seenAt', 'Last looked', { ...system, ...past(30) }),
    ],
    statuses: status(
      ['started', 'Under way', 'primary', 'finished stopped'],
      ['finished', 'Finished', 'success'],
      ['stopped', 'Put aside', 'neutral', 'started', false],
    ),
  },

  'live-show': {
    plural: 'live-shows',
    label: 'Live show',
    labelMany: 'Live shows',
    icon: 'video',
    title: 'title',
    sort: '-startsAt',
    search: ['title', 'description', 'userName'],
    fields: [
      text('title', 'Title', {
        examples: [
          'Lamps from the attic',
          'Saturday bicycle sale',
          'Ask the restorer',
        ],
      }),
      long('description', 'What it is about', {
        ...optional,
        examples: ['New finds, shown one by one.', 'Bring your questions.'],
      }),
      reference('userId', 'Host', 'user'),
      picture('cover', 'Cover', optional),
      date('startsAt', 'Starts', { days: [-20, 20] }),
      number('minutes', 'Planned length', { range: [15, 120], ...minutes }),
      list('listingIds', 'Shown listings', { examples: ['demo:1', 'demo:2'] }),
      flag('chat', 'Chat open'),
      number('viewers', 'Viewers', { ...system, range: [0, 1500] }),
    ],
    statuses: status(
      ['scheduled', 'Announced', 'neutral', 'live cancelled'],
      ['live', 'Live now', 'danger', 'ended'],
      ['ended', 'Ended', 'neutral'],
      ['cancelled', 'Cancelled', 'neutral'],
    ),
  },
};
