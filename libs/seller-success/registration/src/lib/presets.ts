import type { WidgetPresets } from '@marketplace/core/widgets/util';

/** The widgets of this area that are a shared one with options of their own. */
export const presets: WidgetPresets = {
  'home/health-score': {
    like: 'records/explorer/record-progress',
    options: {
      kind: 'task',
      title: 'Account health',
      empty: 'Nothing to do',
      done: 'done',
      reached: 'done',
      open: 'open',
      whenEmpty: 'say',
    },
  },
  'home/next-best-action': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'task',
      title: 'Do this next',
      empty: 'You are all set',
      as: 'rows',
      count: 1,
      sort: 'dueAt',
      filters: [{ name: 'status', value: 'open' }],
      link: 'seller-success/home/seller-task',
      whenEmpty: 'say',
    },
  },
  'home/policy-news': {
    like: 'blocks/text/topics',
    options: {
      title: 'What changed in the rules',
      topics: [
        {
          title: 'Shipping times',
          text: 'Orders ship within two days from now on.',
        },
        {
          title: 'Returns',
          text: 'The window for returns is now thirty days.',
        },
        { title: 'Fees', text: 'The fee for auctions went down.' },
      ],
    },
  },
  'account-health/standing': {
    like: 'records/explorer/record-breakdown',
    options: {
      kind: 'seller',
      title: 'Sellers by standing',
      empty: 'There are no sellers',
      by: 'status',
      partLabel: 'State',
      valueLabel: 'Sellers',
      whenEmpty: 'say',
    },
  },
  'account-health/metric-at-risk': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'metric',
      title: 'Numbers to watch',
      empty: 'Every number is fine',
      as: 'table',
      count: 4,
      sort: 'value',
      link: 'seller-success/account-health/health-issue',
      whenEmpty: 'say',
    },
  },
  'account-health/appeal-status': {
    like: 'blocks/text/steps',
    options: {
      title: 'How an appeal goes',
      steps: [
        { title: 'You appeal', text: 'Say why, with proof.' },
        { title: 'We look', text: 'Within three working days.' },
        { title: 'You hear', text: 'The decision and the reason.' },
      ],
    },
  },
  'service-levels/ship-on-time': {
    like: 'records/explorer/record-progress',
    options: {
      kind: 'order',
      title: 'Shipped on time',
      empty: 'No order yet',
      done: 'shipped',
      reached: 'shipped',
      open: 'waiting',
      whenEmpty: 'say',
    },
  },
  'service-levels/cancellation-rate': {
    like: 'records/explorer/record-breakdown',
    options: {
      kind: 'order',
      title: 'Orders by state',
      empty: 'No order yet',
      by: 'status',
      partLabel: 'State',
      valueLabel: 'Orders',
      whenEmpty: 'say',
    },
  },
  'policy-center/unread-policies': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'policy',
      title: 'Policies to read',
      empty: 'Nothing to read',
      as: 'rows',
      sort: 'title',
      filters: [{ name: 'status', value: 'published' }],
      link: 'seller-success/policy-center/selling-policy',
      whenEmpty: 'say',
    },
  },
  'policy-center/upcoming-changes': {
    like: 'records/explorer/record-countdown',
    options: {
      kind: 'policy',
      title: 'Next rule takes effect',
      empty: 'No change is coming',
      when: 'effectiveAt',
      linkLabel: 'Read the rule',
      link: 'seller-success/policy-center/selling-policy',
      whenEmpty: 'say',
    },
  },
  'policy-center/my-acknowledgements': {
    like: 'blocks/text/checklist',
    options: {
      title: 'Rules to accept',
      things: [
        { name: 'Terms of selling', text: 'Once a year' },
        { name: 'Prohibited items', text: 'When the list changes' },
        { name: 'Data protection', text: 'Before the first order' },
      ],
      canTick: true,
    },
  },
  'verification/what-is-missing': {
    like: 'blocks/text/checklist',
    options: {
      title: 'To get verified',
      things: [
        { name: 'Identity', text: 'A passport or identity card' },
        { name: 'Address', text: 'A bill from the last three months' },
        { name: 'Business register', text: 'For professional sellers' },
      ],
      canTick: true,
    },
  },
  'verification/review-time': {
    like: 'blocks/text/steps',
    options: {
      title: 'How long the check takes',
      steps: [
        { title: 'Upload', text: 'Clear pictures of the documents.' },
        { title: 'Check', text: 'Usually two working days.' },
        { title: 'Badge', text: 'It appears on your profile.' },
      ],
    },
  },
  'verification/payout-hold': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'certificate',
      title: 'Documents holding payouts',
      empty: 'No payout is held',
      as: 'rows',
      sort: 'issuedAt',
      filters: [{ name: 'status', value: 'pending' }],
      link: 'seller-success/verification/verification-step',
      whenEmpty: 'say',
    },
  },
  'permits/open-categories': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'category',
      title: 'Categories to sell in',
      empty: 'No category is open',
      as: 'grid',
      count: 8,
      sort: 'position',
      filters: [{ name: 'status', value: 'visible' }],
      link: 'discovery/categories/category',
      whenEmpty: 'say',
    },
  },
  'permits/permits-expiring': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'certificate',
      title: 'Permits running out',
      empty: 'No permit runs out',
      as: 'rows',
      sort: 'expiresAt',
      filters: [{ name: 'status', value: 'valid' }],
      link: 'seller-success/permits/category-permit',
      whenEmpty: 'say',
    },
  },
  'permits/application-state': {
    like: 'records/explorer/record-breakdown',
    options: {
      kind: 'certificate',
      title: 'Applications by state',
      empty: 'You applied for nothing',
      by: 'status',
      partLabel: 'State',
      valueLabel: 'Applications',
      whenEmpty: 'say',
    },
  },
  'listing-quality/worst-listings': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'listing',
      title: 'Listings to improve',
      empty: 'Every listing does well',
      as: 'table',
      count: 5,
      sort: 'views',
      filters: [{ name: 'status', value: 'live' }],
      link: 'seller-success/listing-quality/listing-diagnosis',
      whenEmpty: 'say',
    },
  },
  'listing-quality/score-trend': {
    like: 'records/explorer/record-breakdown',
    options: {
      kind: 'metric',
      title: 'Quality by measure',
      empty: 'Nothing is measured',
      by: 'label',
      sum: 'value',
      partLabel: 'Measure',
      valueLabel: 'Value',
      whenEmpty: 'say',
    },
  },
  'listing-quality/quick-fixes': {
    like: 'blocks/text/checklist',
    options: {
      title: 'Quick fixes',
      things: [
        { name: 'Add more photos', text: 'Four or more sell faster' },
        {
          name: 'Write a longer description',
          text: 'Say the condition and size',
        },
        { name: 'Name the brand', text: 'People search for it' },
      ],
      canTick: true,
    },
  },
  'growth-advisor/missed-sales': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'listing',
      title: 'Seen but not bought',
      empty: 'Nothing is being missed',
      as: 'rows',
      count: 5,
      sort: '-views',
      filters: [{ name: 'status', value: 'live' }],
      link: 'seller-success/growth-advisor/growth-opportunity',
      whenEmpty: 'say',
    },
  },
  'growth-advisor/demand-near-you': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'listing',
      title: 'In demand now',
      empty: 'Nothing is in demand yet',
      as: 'grid',
      count: 4,
      sort: '-favorites',
      filters: [{ name: 'status', value: 'live' }],
      link: 'seller-success/growth-advisor/growth-opportunity',
      whenEmpty: 'say',
    },
  },
  'academy/recommended-lesson': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'course',
      title: 'Lessons for you',
      empty: 'There are no courses yet',
      as: 'grid',
      count: 3,
      sort: 'title',
      filters: [{ name: 'status', value: 'published' }],
      link: 'seller-success/academy/seller-lesson',
      whenEmpty: 'say',
    },
  },
  'academy/certificate-progress': {
    like: 'records/explorer/record-progress',
    options: {
      kind: 'course',
      title: 'Courses published',
      empty: 'No course yet',
      done: 'published',
      reached: 'ready',
      open: 'in the works',
      whenEmpty: 'say',
    },
  },
  'academy/next-webinar': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'course',
      title: 'New in the academy',
      empty: 'No new course',
      as: 'rows',
      count: 2,
      sort: '-publishedAt',
      filters: [{ name: 'status', value: 'published' }],
      link: 'seller-success/academy/seller-lesson',
      whenEmpty: 'say',
    },
  },
  'holidays/shop-closed-soon': {
    like: 'blocks/notices/notice',
    options: {
      title: 'Going away?',
      text: 'Pause your listings and set a note, so buyers know when you are back.',
      link: 'Set up holidays',
      path: 'seller-success/holidays',
    },
  },
  'holidays/peak-dates': {
    like: 'blocks/text/text-table',
    options: {
      title: 'Busy days',
      columns: ['Occasion', 'Days to prepare', 'What to do'],
      rows: [
        'Spring cleaning | 14 | List early',
        'Back to school | 21 | Stock up',
        'December holidays | 30 | Set shipping deadlines',
      ],
    },
  },
  'holidays/affected-orders': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'listing',
      title: 'Paused listings',
      empty: 'Nothing is paused',
      as: 'rows',
      sort: '-publishedAt',
      filters: [{ name: 'status', value: 'paused' }],
      link: 'seller-success/holidays/closure',
      whenEmpty: 'say',
    },
  },
  'seller-support/open-cases': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'case',
      title: 'Open cases',
      empty: 'You have no open case',
      as: 'table',
      sort: '-updatedAt',
      filters: [{ name: 'status', value: 'open' }],
      link: 'seller-success/seller-support/my-support-case',
      whenEmpty: 'say',
    },
  },
  'seller-support/suggested-answers': {
    like: 'blocks/text/topics',
    options: {
      title: 'Before you write',
      topics: [
        {
          title: 'When is money paid out?',
          text: 'Two days after the order is delivered.',
        },
        {
          title: 'Can I change a price?',
          text: 'Yes, until somebody has bought it.',
        },
        {
          title: 'What if a buyer does not pay?',
          text: 'The order is cancelled after three days.',
        },
      ],
    },
  },
  'seller-support/callback-slot': {
    like: 'records/explorer/record-countdown',
    options: {
      kind: 'case',
      title: 'Next answer due',
      empty: 'No answer is due',
      when: 'answerBy',
      linkLabel: 'Open the case',
      link: 'seller-success/seller-support/my-support-case',
      whenEmpty: 'say',
    },
  },
  'fee-estimator/take-rate': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'category',
      title: 'Fees by category',
      empty: 'No category is shown',
      as: 'table',
      count: 8,
      sort: '-listings',
      filters: [{ name: 'status', value: 'visible' }],
      link: 'seller-success/fee-estimator/fee-schedule',
      whenEmpty: 'say',
    },
  },
  'fee-estimator/upcoming-fee-changes': {
    like: 'blocks/text/topics',
    options: {
      title: 'Fees that change',
      topics: [
        { title: 'Auctions', text: 'The fee drops by one point.' },
        { title: 'Featured listings', text: 'A flat fee replaces the share.' },
        { title: 'Small sales', text: 'No fee below ten.' },
      ],
    },
  },
};
