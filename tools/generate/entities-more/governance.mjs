/** What the company decides, promises, checks and measures. What a field can have is explained in ../entities.mjs. */
import {
  choice,
  date,
  flag,
  future,
  list,
  long,
  money,
  number,
  optional,
  past,
  percentage,
  reference,
  status,
  system,
  text,
} from '../describe.mjs';

const own = { ...system, ...optional };

export default {
  'approval-rule': {
    plural: 'approval-rules',
    label: 'Approval rule',
    labelMany: 'Approval rules',
    icon: 'shield',
    title: 'name',
    sort: 'name',
    search: ['name', 'approverName', 'companyName'],
    fields: [
      text('name', 'Name', {
        examples: ['Large orders', 'New suppliers', 'Big discounts'],
      }),
      choice('subject', 'About', {
        order: ['Orders', 'primary'],
        purchase: 'Purchases',
        discount: ['Discounts', 'warning'],
        payment: ['Payments', 'success'],
      }),
      money('threshold', 'From this amount', { range: [100, 20000] }),
      reference('approverId', 'Approves', 'user'),
      reference('backupId', 'Instead of them', 'user', optional),
      reference('companyId', 'Only for', 'company', optional),
      number('steps', 'Signatures needed', { range: [1, 3] }),
    ],
    statuses: status(
      ['draft', 'Draft', 'neutral', 'active'],
      ['active', 'In force', 'success', 'paused', false],
      ['paused', 'Paused', 'warning', 'active'],
    ),
  },

  'business-rule': {
    plural: 'business-rules',
    label: 'Rule',
    labelMany: 'Rules',
    icon: 'workflow',
    title: 'name',
    sort: 'priority',
    search: ['name', 'condition', 'outcome', 'ownerName'],
    fields: [
      text('name', 'Name', {
        examples: [
          'Free delivery over fifty',
          'Check new sellers',
          'Never below cost',
        ],
      }),
      choice('area', 'Area', {
        pricing: ['Pricing', 'primary'],
        delivery: 'Delivery',
        trust: ['Trust', 'warning'],
        rewards: ['Rewards', 'success'],
      }),
      text('condition', 'When', {
        examples: [
          'The bag is worth more than 50',
          'A seller is new',
          'A price is under cost',
        ],
      }),
      text('outcome', 'Then', {
        examples: [
          'Delivery costs nothing',
          'Somebody looks first',
          'Refuse it',
        ],
      }),
      number('priority', 'Order', { range: [1, 100] }),
      reference('ownerId', 'Looked after by', 'user'),
      date('validFrom', 'Valid from', { ...optional, ...past(300) }),
      number('matches', 'Applied', { ...system, range: [0, 5000] }),
    ],
    statuses: status(
      ['draft', 'Draft', 'neutral', 'testing off'],
      ['testing', 'Being tried', 'warning', 'live draft off'],
      ['live', 'Live', 'success', 'off', false],
      ['off', 'Switched off', 'neutral', 'testing', false],
    ),
  },

  certificate: {
    plural: 'certificates',
    label: 'Certificate',
    labelMany: 'Certificates',
    icon: 'shield',
    title: 'title',
    sort: 'expiresAt',
    search: ['title', 'holder', 'issuer', 'companyName'],
    fields: [
      text('title', 'Title', {
        examples: ['Electrical safety', 'Tax exemption', 'Proof of origin'],
      }),
      choice('kind', 'Kind', {
        safety: ['Safety', 'warning'],
        tax: 'Tax',
        origin: ['Origin', 'primary'],
        authenticity: ['Authenticity', 'success'],
      }),
      text('holder', 'Issued to', {
        examples: ['Harbour Supply', 'Ada Field', 'Calder Schools'],
      }),
      reference('companyId', 'Company', 'company', optional),
      text('issuer', 'Issued by', {
        examples: [
          'Eastmere Test Lab',
          'Port Alder Chamber',
          'Northfield Office',
        ],
      }),
      date('issuedAt', 'Issued', past(600)),
      date('expiresAt', 'Expires', { days: [-30, 600] }),
      text('fileName', 'File', {
        ...optional,
        examples: ['certificate.pdf', 'proof.pdf'],
      }),
    ],
    statuses: status(
      ['pending', 'To check', 'warning', 'valid rejected'],
      ['valid', 'Valid', 'success', 'expired revoked', false],
      ['expired', 'Expired', 'danger', 'pending', false],
      ['revoked', 'Withdrawn', 'danger'],
      ['rejected', 'Refused', 'neutral'],
    ),
  },

  contract: {
    plural: 'contracts',
    label: 'Contract',
    labelMany: 'Contracts',
    icon: 'file',
    title: 'title',
    sort: 'endsAt',
    search: ['title', 'number', 'companyName', 'ownerName'],
    fields: [
      text('title', 'Title', {
        examples: [
          'Delivery agreement',
          'Framework for supplies',
          'Cleaning of the stores',
        ],
      }),
      text('number', 'Contract number', {
        ...system,
        examples: ['C-2001', 'C-2002', 'C-2003'],
      }),
      choice('kind', 'Kind', {
        supply: ['Supply', 'primary'],
        service: 'Service',
        sales: ['Sales', 'success'],
        lease: 'Lease',
      }),
      reference('companyId', 'With', 'company'),
      reference('ownerId', 'Looked after by', 'user'),
      money('value', 'Worth', { range: [1000, 90000] }),
      date('startsAt', 'Starts', past(500)),
      date('endsAt', 'Ends', future(500)),
      number('noticeDays', 'Notice', { range: [14, 180], unit: 'day' }),
      flag('renews', 'Renews by itself'),
    ],
    statuses: status(
      ['draft', 'Draft', 'neutral', 'review cancelled'],
      ['review', 'Being agreed', 'warning', 'signed draft cancelled'],
      ['signed', 'Signed', 'success', 'ended', false],
      ['ended', 'Ended', 'neutral'],
      ['cancelled', 'Cancelled', 'neutral'],
    ),
  },

  policy: {
    plural: 'policies',
    label: 'Policy',
    labelMany: 'Policies',
    icon: 'file',
    title: 'title',
    sort: 'title',
    search: ['title', 'summary', 'ownerName'],
    fields: [
      text('title', 'Title', {
        examples: ['Returns', 'What may be sold', 'Passwords and sign-in'],
      }),
      choice('area', 'Area', {
        selling: ['Selling', 'primary'],
        buying: 'Buying',
        security: ['Security', 'warning'],
        people: ['People', 'success'],
      }),
      long('summary', 'In short', {
        examples: [
          'Fourteen days to send it back.',
          'No weapons and no living animals.',
          'Two steps to sign in for staff.',
        ],
      }),
      reference('ownerId', 'Looked after by', 'user'),
      number('version', 'Version', { ...system, range: [1, 8] }),
      date('effectiveAt', 'Applies from', { days: [-400, 30] }),
      date('reviewAt', 'Look at it again', { ...optional, ...future(400) }),
    ],
    statuses: status(
      ['draft', 'Draft', 'neutral', 'review'],
      ['review', 'In review', 'warning', 'published draft'],
      ['published', 'Published', 'success', 'retired', false],
      ['retired', 'Retired', 'neutral'],
    ),
  },

  role: {
    plural: 'roles',
    label: 'Role',
    labelMany: 'Roles',
    icon: 'user',
    title: 'name',
    sort: 'name',
    search: ['name', 'description', 'ownerName'],
    fields: [
      text('name', 'Name', {
        examples: ['Counter staff', 'Buyer', 'Moderator'],
      }),
      long('description', 'What it is for', {
        ...optional,
        examples: ['Sells and takes back.', 'Orders from suppliers.'],
      }),
      list('permissions', 'May', {
        examples: [
          'selling.orders.view',
          'selling.orders.manage',
          'operations.reported.view',
        ],
      }),
      list('memberIds', 'Who has it', {
        examples: ['demo:1', 'demo:2', 'demo:3'],
        entity: 'user',
        count: 3,
      }),
      reference('ownerId', 'Looked after by', 'user'),
      flag('sensitive', 'Needs a second look'),
    ],
    statuses: status(
      ['draft', 'Draft', 'neutral', 'active'],
      ['active', 'In use', 'success', 'retired', false],
      ['retired', 'Retired', 'neutral', 'active', false],
    ),
  },

  incident: {
    plural: 'incidents',
    label: 'Incident',
    labelMany: 'Incidents',
    icon: 'activity',
    title: 'title',
    sort: '-startedAt',
    search: ['title', 'summary', 'assigneeName'],
    fields: [
      text('title', 'What happened', {
        examples: [
          'Payments are slow',
          'Water in the cellar',
          'Wrong labels printed',
        ],
      }),
      choice('severity', 'How bad', {
        minor: 'Minor',
        major: ['Major', 'warning'],
        critical: ['Critical', 'danger'],
      }),
      choice('area', 'Area', {
        system: ['System', 'primary'],
        building: 'Building',
        quality: ['Quality', 'warning'],
      }),
      reference('reporterId', 'Reported by', 'user'),
      reference('assigneeId', 'Who takes care', 'user', optional),
      date('startedAt', 'Started', past(60)),
      date('resolvedAt', 'Solved', { ...optional, ...past(20) }),
      long('summary', 'What we know', {
        ...optional,
        examples: ['A provider answers slowly.', 'A pipe broke.'],
      }),
    ],
    statuses: status(
      ['open', 'Open', 'danger', 'working resolved'],
      ['working', 'Being worked on', 'warning', 'resolved open'],
      ['resolved', 'Solved', 'success', 'open', false],
    ),
  },

  experiment: {
    plural: 'experiments',
    label: 'Experiment',
    labelMany: 'Experiments',
    icon: 'chart',
    title: 'name',
    sort: '-startedAt',
    search: ['name', 'hypothesis', 'ownerName'],
    fields: [
      text('name', 'Name', {
        examples: [
          'Bigger pictures',
          'Shorter checkout',
          'Price with tax first',
        ],
      }),
      long('hypothesis', 'What we expect', {
        examples: [
          'More people open a listing.',
          'Fewer give up half way.',
          'Fewer questions about tax.',
        ],
      }),
      reference('ownerId', 'Run by', 'user'),
      text('measure', 'Measured by', {
        examples: [
          'Orders per visit',
          'Finished checkouts',
          'Questions per order',
        ],
      }),
      percentage('share', 'Visitors in it', { range: [5, 100] }),
      number('lift', 'Change in percent', { ...own, range: [-10, 20] }),
      date('startedAt', 'Started', { ...optional, ...past(60) }),
    ],
    statuses: status(
      ['draft', 'Draft', 'neutral', 'running'],
      ['running', 'Running', 'primary', 'paused finished'],
      ['paused', 'Paused', 'warning', 'running finished'],
      ['finished', 'Finished', 'success'],
    ),
  },

  goal: {
    plural: 'goals',
    label: 'Goal',
    labelMany: 'Goals',
    icon: 'chart',
    title: 'title',
    sort: 'dueAt',
    search: ['title', 'measure', 'ownerName'],
    fields: [
      text('title', 'Goal', {
        examples: [
          'Answer within a day',
          'Fewer returns',
          'More sellers in Eastmere',
        ],
      }),
      reference('ownerId', 'Whose', 'user'),
      text('measure', 'Counted in', {
        examples: ['Answers', 'Returns', 'Sellers'],
      }),
      number('target', 'Target', { range: [10, 1000] }),
      number('current', 'So far', { range: [0, 1000] }),
      date('dueAt', 'Until', { days: [-30, 200] }),
    ],
    statuses: status(
      ['on-track', 'On track', 'success', 'at-risk reached dropped'],
      ['at-risk', 'At risk', 'warning', 'on-track reached dropped'],
      ['reached', 'Reached', 'primary'],
      ['dropped', 'Dropped', 'neutral'],
    ),
  },

  project: {
    plural: 'projects',
    label: 'Project',
    labelMany: 'Projects',
    icon: 'workflow',
    title: 'name',
    sort: 'dueAt',
    search: ['name', 'summary', 'ownerName'],
    fields: [
      text('name', 'Name', {
        examples: [
          'New store in Northfield',
          'Winter campaign',
          'Move the warehouse',
        ],
      }),
      long('summary', 'About', {
        ...optional,
        examples: ['Open before spring.', 'Without a day of standstill.'],
      }),
      reference('ownerId', 'Led by', 'user'),
      money('budget', 'Budget', { range: [2000, 90000] }),
      money('spent', 'Spent', { range: [0, 90000] }),
      percentage('progress', 'Done', { range: [0, 100] }),
      date('startsAt', 'Starts', past(200)),
      date('dueAt', 'Due', future(200)),
    ],
    statuses: status(
      ['planned', 'Planned', 'neutral', 'running cancelled'],
      ['running', 'Under way', 'primary', 'paused done cancelled'],
      ['paused', 'On hold', 'warning', 'running cancelled'],
      ['done', 'Done', 'success'],
      ['cancelled', 'Cancelled', 'neutral'],
    ),
  },

  release: {
    plural: 'releases',
    label: 'Release',
    labelMany: 'Releases',
    icon: 'play',
    title: 'name',
    sort: '-plannedAt',
    search: ['name', 'notes', 'ownerName'],
    fields: [
      text('name', 'Name', {
        examples: ['Checkout 4.2', 'Spring rules', 'Search update'],
      }),
      choice('kind', 'What', {
        app: ['Application', 'primary'],
        rules: ['Rules', 'warning'],
        content: 'Content',
      }),
      reference('ownerId', 'Looked after by', 'user'),
      long('notes', 'What changes', {
        ...optional,
        examples: ['Two faults fixed.', 'New delivery rules.'],
      }),
      date('plannedAt', 'Planned for', { days: [-60, 30] }),
      number('changes', 'Changes', { range: [1, 40] }),
      percentage('rolledOut', 'Rolled out', { range: [0, 100] }),
    ],
    statuses: status(
      ['planned', 'Planned', 'neutral', 'rolling cancelled'],
      ['rolling', 'Rolling out', 'primary', 'live rolled-back'],
      ['live', 'Live', 'success', 'rolled-back', false],
      ['rolled-back', 'Taken back', 'danger', 'planned', false],
      ['cancelled', 'Cancelled', 'neutral'],
    ),
  },

  report: {
    plural: 'reports',
    label: 'Report',
    labelMany: 'Reports',
    icon: 'chart',
    title: 'title',
    sort: 'title',
    search: ['title', 'summary', 'ownerName'],
    fields: [
      text('title', 'Title', {
        examples: ['Sales by week', 'Removed listings', 'Packaging we used'],
      }),
      choice('topic', 'Topic', {
        sales: ['Sales', 'primary'],
        trust: ['Trust', 'warning'],
        environment: ['Environment', 'success'],
        finance: 'Finance',
      }),
      choice('schedule', 'Made', {
        once: 'Once',
        weekly: 'Every week',
        monthly: 'Every month',
      }),
      reference('ownerId', 'Looked after by', 'user'),
      long('summary', 'What it shows', {
        ...optional,
        examples: ['What was sold and where.', 'What was taken down and why.'],
      }),
      number('rows', 'Rows', { ...system, range: [0, 5000] }),
      date('lastRunAt', 'Last made', { ...own, ...past(30) }),
    ],
    statuses: status(
      ['draft', 'Draft', 'neutral', 'published archived'],
      ['published', 'Published', 'success', 'archived', false],
      ['archived', 'Archived', 'neutral'],
    ),
  },

  'sync-run': {
    plural: 'sync-runs',
    label: 'Sync run',
    labelMany: 'Sync runs',
    icon: 'link',
    title: '{connectionName}: {job}',
    sort: '-startedAt',
    search: ['connectionName', 'job', 'problem'],
    fields: [
      text('connectionName', 'Connection', {
        examples: ['Old shop', 'Warehouse system', 'Accounting'],
      }),
      text('job', 'Job', {
        examples: ['Listings', 'Stock levels', 'Invoices'],
      }),
      choice('direction', 'Direction', {
        in: ['Brought in', 'primary'],
        out: 'Sent out',
      }),
      date('startedAt', 'Started', past(10)),
      date('finishedAt', 'Finished', { ...optional, ...past(9) }),
      number('read', 'Read', { range: [100, 900] }),
      number('changed', 'Changed', { range: [0, 90] }),
      number('failed', 'Failed', { range: [0, 9] }),
      long('problem', 'What went wrong', {
        ...optional,
        examples: [
          'The other side did not answer.',
          'Some prices are missing.',
        ],
      }),
    ],
    statuses: status(
      ['running', 'Running', 'primary', 'succeeded failed'],
      ['succeeded', 'Succeeded', 'success'],
      ['failed', 'Failed', 'danger', 'running'],
    ),
  },
};
