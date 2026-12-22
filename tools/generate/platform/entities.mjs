/**
 * What people build with on top of the platform: workflows that do routine work,
 * and apps with their keys and webhooks. What a field can have is explained in ../entities.mjs.
 */
import {
  choice,
  date,
  flag,
  future,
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
  rating,
  record,
  reference,
  status,
  system,
  text,
} from '../describe.mjs';

const own = { ...system, ...optional };
const TOPICS = ['order.placed', 'stock.low', 'claim.opened'];
const SCOPES = ['listings.read', 'orders.read', 'orders.write'];

/** What a run or a request was about: one more thing, whatever it is. */
const about = [
  text('aboutKind', 'About what', {
    ...optional,
    examples: ['order', 'listing'],
  }),
  text('aboutId', 'About which one', {
    ...optional,
    examples: ['demo:1', 'demo:2'],
  }),
  text('aboutName', 'About', { ...own, examples: ['A-10401', 'A-10402'] }),
];

export const PLATFORM_ENTITIES = {
  workflow: {
    plural: 'workflows',
    label: 'Workflow',
    labelMany: 'Workflows',
    icon: 'workflow',
    title: 'name',
    sort: 'name',
    search: ['name', 'purpose', 'trigger', 'ownerName'],
    fields: [
      text('name', 'Name', {
        examples: [
          'Check large orders',
          'Reorder what runs low',
          'Thank a new customer',
          'Close the week',
        ],
      }),
      choice('kind', 'Kind', {
        flow: ['Workflow', 'primary'],
        approval: ['Approval chain', 'warning'],
        table: ['Decision table', 'success'],
        'data-flow': 'Data flow',
        assistant: ['Assistant', 'primary'],
      }),
      long('purpose', 'What it is for', {
        ...optional,
        examples: [
          'Somebody looks at every order above a limit.',
          'Nobody has to watch the shelves.',
        ],
      }),
      choice('team', 'Team', {
        orders: 'Orders',
        stock: 'Stock',
        customers: 'Customers',
        money: 'Money',
        content: 'Content',
      }),
      reference('ownerId', 'Looked after by', 'user'),
      text('trigger', 'Starts with', {
        ...optional,
        examples: [...TOPICS, 'schedule', 'by-hand'],
      }),
      record('definition', 'What it does', {
        example: { steps: [], links: [] },
      }),
      number('limitPerHour', 'Most runs in an hour', { range: [10, 200] }),
      number('minutesSaved', 'Minutes one run saves', { range: [1, 30] }),
      number('version', 'Version', { ...system, range: [1, 6] }),
      items(
        'versions',
        'Versions',
        'WorkflowVersion',
        [
          number('number', 'Version', { range: [1, 6] }),
          text('note', 'What changed', {
            examples: [
              'The first one',
              'A higher limit',
              'Asks the manager, too',
            ],
          }),
          reference('publishedById', 'Published by', 'user'),
          date('publishedAt', 'Published', past(200)),
          record('definition', 'What it did', {
            example: { steps: [], links: [] },
          }),
        ],
        system,
      ),
      number('runs', 'Runs so far', { ...system, range: [0, 900] }),
      percentage('successRate', 'Went well', { ...system, range: [70, 100] }),
      date('lastRunAt', 'Last run', { ...own, ...past(9) }),
      date('nextRunAt', 'Next run', { ...own, ...future(7) }),
      date('updatedAt', 'Changed', { ...system, ...past(90) }),
    ],
    statuses: status(
      ['draft', 'Draft', 'neutral', 'on archived'],
      ['on', 'On', 'success', 'paused archived', false],
      ['paused', 'Paused', 'warning', 'on archived'],
      ['archived', 'Archived', 'neutral'],
    ),
  },

  'workflow-run': {
    plural: 'workflow-runs',
    label: 'Run',
    labelMany: 'Runs',
    icon: 'activity',
    title: '{number}: {workflowName}',
    sort: '-startedAt',
    search: ['number', 'workflowName', 'aboutName', 'startedBy', 'problem'],
    fields: [
      text('number', 'Run number', {
        ...system,
        examples: ['R-5001', 'R-5002'],
      }),
      reference('workflowId', 'Workflow', 'workflow'),
      number('version', 'Version', { ...system, range: [1, 6] }),
      text('startedBy', 'Started by', {
        examples: [...TOPICS, 'schedule', 'by-hand'],
      }),
      ...about,
      items(
        'steps',
        'Steps',
        'WorkflowRunStep',
        [
          text('stepId', 'Which step', {
            examples: ['start', 'check', 'task'],
          }),
          text('name', 'Step', {
            examples: [
              'An order was placed',
              'Is it above the limit?',
              'Hand out a task',
            ],
          }),
          text('type', 'Kind of step', {
            examples: ['trigger', 'condition', 'action'],
          }),
          text('result', 'How it went', {
            examples: ['done', 'waiting', 'failed'],
          }),
          text('port', 'Went on with', {
            ...optional,
            examples: ['yes', 'no', 'next'],
          }),
          date('startedAt', 'Started', past(1)),
          number('milliseconds', 'Took', {
            range: [4, 900],
            unit: 'millisecond',
          }),
          number('attempts', 'Attempts', { range: [1, 3] }),
          record('input', 'What went in', {
            ...optional,
            example: { total: 640 },
          }),
          record('output', 'What came out', {
            ...optional,
            example: { taskId: 'demo:4' },
          }),
          text('problem', 'What went wrong', {
            ...optional,
            examples: ['Nobody answered in time'],
          }),
        ],
        system,
      ),
      record('values', 'What it knows', { ...system, example: { total: 640 } }),
      flag('isTest', 'Only a test'),
      number('depth', 'Workflows before it', { ...system, range: [0, 2] }),
      text('problem', 'What went wrong', {
        ...own,
        examples: ['The step “Hand out a task” failed'],
      }),
      date('startedAt', 'Started', { ...system, ...past(9) }),
      date('resumeAt', 'Goes on', { ...own, ...future(2) }),
      date('finishedAt', 'Finished', { ...own, ...past(9) }),
    ],
    statuses: status(
      ['running', 'Running', 'primary', 'waiting done failed stopped'],
      ['waiting', 'Waiting', 'warning', 'running done failed stopped'],
      ['done', 'Done', 'success'],
      ['failed', 'Failed', 'danger', 'running stopped'],
      ['stopped', 'Stopped', 'neutral'],
    ),
  },

  app: {
    plural: 'apps',
    label: 'App',
    labelMany: 'Apps',
    icon: 'puzzle',
    title: 'name',
    sort: 'name',
    search: ['name', 'summary', 'developerName'],
    fields: [
      text('name', 'Name', {
        examples: [
          'Parcel Pilot',
          'Ledger Link',
          'Review Radar',
          'Stock Sense',
        ],
      }),
      text('summary', 'In one line', {
        examples: [
          'Labels for every carrier in one go',
          'Your sales in your books',
          'Answers reviews in time',
        ],
      }),
      long('description', 'What it does', {
        examples: [
          'It prints a label as soon as an order is paid.',
          'Every evening it sends the day to your ledger.',
        ],
      }),
      picture('logo', 'Logo'),
      pictures('pictures', 'Pictures', { count: 2 }),
      choice('category', 'Category', {
        shipping: 'Shipping',
        accounting: 'Accounting',
        marketing: 'Marketing',
        support: 'Support',
        stock: 'Stock',
        design: 'Design',
      }),
      reference('developerId', 'Made by', 'user'),
      list('permissions', 'What it may do', { examples: SCOPES }),
      choice('pricing', 'Price', {
        free: ['Free', 'success'],
        monthly: 'Every month',
        usage: 'By use',
      }),
      money('price', 'Costs', { ...optional, range: [5, 90] }),
      text('website', 'Website', {
        ...optional,
        examples: ['https://parcel-pilot.invalid'],
      }),
      text('privacyAddress', 'Privacy notice', {
        ...optional,
        examples: ['https://parcel-pilot.invalid/privacy'],
      }),
      text('supportEmail', 'Help by email', {
        examples: ['help@parcel-pilot.invalid', 'help@ledger-link.invalid'],
      }),
      list('places', 'Shows up in', {
        examples: ['An order', 'A listing', 'The menu'],
      }),
      number('version', 'Version', { ...system, range: [1, 9] }),
      items(
        'versions',
        'Versions',
        'AppVersion',
        [
          number('number', 'Version', { range: [1, 9] }),
          text('note', 'What is new', {
            examples: ['The first one', 'Faster', 'Works with returns'],
          }),
          list('permissions', 'What it may do', { examples: SCOPES }),
          date('publishedAt', 'Published', past(300)),
        ],
        system,
      ),
      number('installs', 'Installed by', { ...system, range: [0, 4000] }),
      rating('rating', 'Rating', { ...system, range: [3, 5] }),
      number('reviews', 'Reviews', { ...system, range: [0, 300] }),
      long('reviewNote', 'What the reviewer says', {
        ...own,
        examples: [
          'Say why it needs to change orders.',
          'The privacy notice can’t be opened.',
        ],
      }),
      date('updatedAt', 'Changed', { ...system, ...past(120) }),
    ],
    statuses: status(
      ['draft', 'Draft', 'neutral', 'review'],
      ['review', 'In review', 'warning', 'live rejected draft'],
      ['live', 'In the store', 'success', 'paused', false],
      ['rejected', 'Sent back', 'danger', 'review draft'],
      ['paused', 'Taken out', 'neutral', 'live', false],
    ),
  },

  'installed-app': {
    plural: 'installed-apps',
    label: 'Installed app',
    labelMany: 'Installed apps',
    icon: 'puzzle',
    title: 'appName',
    sort: 'installedAt',
    search: ['appName', 'installedByName'],
    fields: [
      reference('appId', 'App', 'app'),
      reference('installedById', 'Installed by', 'user'),
      number('version', 'Version', { ...system, range: [1, 9] }),
      list('permissions', 'What it may do', { examples: SCOPES }),
      list('askedFor', 'What it asks for now', {
        ...system,
        examples: ['orders.write'],
      }),
      record('settings', 'Settings', {
        example: { carrier: 'Pellworth Post' },
      }),
      number('requests', 'Requests this month', {
        ...system,
        range: [0, 9000],
      }),
      date('installedAt', 'Installed', { ...system, ...past(300) }),
      date('lastUsedAt', 'Last used', { ...own, ...past(9) }),
    ],
    statuses: status(
      ['active', 'Active', 'success', 'paused asks removed', false],
      ['asks', 'Asks for more', 'warning', 'active paused removed'],
      ['paused', 'Paused', 'neutral', 'active removed', false],
      ['removed', 'Removed', 'neutral'],
    ),
  },

  'api-key': {
    plural: 'api-keys',
    label: 'API key',
    labelMany: 'API keys',
    icon: 'key',
    title: 'name',
    sort: '-createdAt',
    search: ['name', 'hint', 'ownerName'],
    fields: [
      text('name', 'Name', {
        examples: [
          'Price import',
          'Nightly backup',
          'Our website',
          'Trying things out',
        ],
      }),
      reference('ownerId', 'Belongs to', 'user'),
      reference('appId', 'App', 'app', optional),
      choice('mode', 'For', {
        test: ['Test data', 'warning'],
        live: ['Real data', 'success'],
      }),
      text('hint', 'Looks like', {
        ...system,
        examples: ['mk_test_7f…a1c4', 'mk_live_02…9be7'],
      }),
      list('scopes', 'What it may do', { examples: SCOPES }),
      list('addresses', 'Only from', {
        examples: ['203.0.113.7', '198.51.100.24'],
      }),
      number('requestsPerMinute', 'Most requests in a minute', {
        range: [30, 600],
      }),
      number('requests', 'Requests this month', {
        ...system,
        range: [0, 9000],
      }),
      date('createdAt', 'Made', { ...system, ...past(300) }),
      date('expiresAt', 'Valid until', { ...optional, ...future(300) }),
      date('lastUsedAt', 'Last used', { ...own, ...past(9) }),
    ],
    statuses: status(
      ['active', 'Active', 'success', 'revoked', false],
      ['revoked', 'Revoked', 'danger'],
    ),
  },

  webhook: {
    plural: 'webhooks',
    label: 'Webhook',
    labelMany: 'Webhooks',
    icon: 'webhook',
    title: 'name',
    sort: 'name',
    search: ['name', 'address', 'topics'],
    fields: [
      text('name', 'Name', {
        examples: ['Tell the warehouse', 'Update our books', 'Chat message'],
      }),
      text('address', 'Address', {
        examples: [
          'https://hooks.warehouse.invalid/orders',
          'https://books.invalid/in',
        ],
      }),
      reference('ownerId', 'Belongs to', 'user'),
      reference('appId', 'App', 'app', optional),
      list('topics', 'When', { examples: TOPICS }),
      text('secretHint', 'Signed with', {
        ...system,
        examples: ['whs_…4f1c', 'whs_…b02e'],
      }),
      number('failuresInARow', 'Failures in a row', {
        ...system,
        range: [0, 6],
      }),
      percentage('successRate', 'Delivered', { ...system, range: [60, 100] }),
      date('lastDeliveryAt', 'Last message', { ...own, ...past(3) }),
      date('createdAt', 'Made', { ...system, ...past(300) }),
    ],
    statuses: status(
      ['active', 'Active', 'success', 'failing paused', false],
      ['failing', 'Doesn’t answer', 'danger', 'active paused'],
      ['paused', 'Paused', 'neutral', 'active', false],
    ),
  },

  'webhook-delivery': {
    plural: 'webhook-deliveries',
    label: 'Message',
    labelMany: 'Messages',
    icon: 'send',
    title: '{webhookName}: {topic}',
    sort: '-createdAt',
    search: ['topic', 'webhookName'],
    fields: [
      reference('webhookId', 'Webhook', 'webhook'),
      text('topic', 'Topic', { examples: TOPICS }),
      record('body', 'What we sent', { example: { topic: 'order.placed' } }),
      items(
        'attempts',
        'Attempts',
        'DeliveryAttempt',
        [
          date('at', 'When', past(2)),
          number('statusCode', 'Answer', { ...optional, range: [200, 503] }),
          number('milliseconds', 'Took', {
            range: [40, 9000],
            unit: 'millisecond',
          }),
          text('answer', 'What they said', {
            ...optional,
            examples: ['ok', 'Service unavailable'],
          }),
        ],
        system,
      ),
      date('nextAttemptAt', 'Next attempt', { ...own, ...future(1) }),
      date('createdAt', 'Made', { ...system, ...past(9) }),
    ],
    statuses: status(
      ['waiting', 'Waiting', 'primary', 'delivered retrying failed'],
      ['retrying', 'Trying again', 'warning', 'delivered failed'],
      ['delivered', 'Delivered', 'success', 'waiting', false],
      ['failed', 'Given up', 'danger', 'waiting'],
    ),
  },

  'api-request': {
    plural: 'api-requests',
    label: 'Request',
    labelMany: 'Requests',
    icon: 'terminal',
    title: '{method} {path}',
    sort: '-at',
    search: ['path', 'keyName', 'problem'],
    fields: [
      choice('method', 'Method', {
        GET: ['GET', 'success'],
        POST: ['POST', 'primary'],
        PUT: ['PUT', 'warning'],
        DELETE: ['DELETE', 'danger'],
      }),
      text('path', 'Path', {
        examples: ['/v1/listings', '/v1/orders/demo:4', '/v1/orders'],
      }),
      reference('keyId', 'Key', 'api-key'),
      reference('ownerId', 'Belongs to', 'user'),
      number('statusCode', 'Answer', { range: [200, 200] }),
      number('milliseconds', 'Took', { range: [12, 900], unit: 'millisecond' }),
      record('question', 'What was asked', {
        ...optional,
        example: { pageSize: 10 },
      }),
      record('answer', 'What we said', {
        ...optional,
        example: { total: 180 },
      }),
      text('problem', 'What went wrong', {
        ...optional,
        examples: ['This key may not change orders'],
      }),
      date('at', 'When', past(6)),
    ],
  },
};
