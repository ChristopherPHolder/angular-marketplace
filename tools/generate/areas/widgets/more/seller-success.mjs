/** `seller-success`: how a seller stands, what to improve and where to get help. */
import {
  byDomain,
  far,
  groups,
  heads,
  howTo,
  list,
  reading,
  table,
  toDo,
  until,
  worked,
} from './shared/staff-short.mjs';

export default byDomain({
  home: {
    'health score': far(
      'task',
      'Account health',
      'How much of what keeps the account healthy is done.',
      'Nothing to do',
      ['done', 'open'],
      { done: ['done'] },
    ),
    'next best action': list(
      'task',
      'Do this next',
      'The most pressing task.',
      'You are all set',
      {
        status: ['open', 'doing'],
        by: ['dueAt'],
        as: 'detailed rows',
        count: 1,
      },
    ),
    'policy news': reading(
      'What changed in the rules',
      'The latest changes in short.',
      [
        'Shipping times | Orders ship within two days from now on.',
        'Returns | The window for returns is now thirty days.',
        'Fees | The fee for auctions went down.',
      ],
    ),
  },
  'account-health': {
    standing: groups(
      'seller',
      'Sellers by standing',
      'How many sellers are active, away or blocked.',
      'There are no sellers',
      ['status', 'State', 'Sellers'],
    ),
    'metric at risk': list(
      'metric',
      'Numbers to watch',
      'Measures that are below what is asked.',
      'Every number is fine',
      { by: ['value'], as: 'table', count: 4 },
    ),
    'appeal status': howTo(
      'How an appeal goes',
      'What happens after you object.',
      [
        'You appeal | Say why, with proof.',
        'We look | Within three working days.',
        'You hear | The decision and the reason.',
      ],
    ),
  },
  'service-levels': {
    'ship on time': far(
      'order',
      'Shipped on time',
      'The share of orders that are on their way or arrived.',
      'No order yet',
      ['shipped', 'waiting'],
      { done: ['shipped'] },
    ),
    'response time': worked(
      'Time to answer',
      'What the answering time means for your level.',
      [
        'hours:Hours until you answer::12:1:96',
        'messages:Messages a week::30:1:500',
      ],
      ['total:Hours spent waiting:'],
      'const total = hours * messages;',
      { hint: 'Under a day counts as fast.' },
    ),
    'cancellation rate': groups(
      'order',
      'Orders by state',
      'How many are cancelled or returned.',
      'No order yet',
      ['status', 'State', 'Orders'],
    ),
  },
  'policy-center': {
    'unread policies': list(
      'policy',
      'Policies to read',
      'The rules that are in force.',
      'Nothing to read',
      { status: ['published'], by: ['title'], as: 'list' },
    ),
    'upcoming changes': until(
      'policy',
      'Next rule takes effect',
      'The time until a new rule counts.',
      'No change is coming',
      'effectiveAt',
      'Read the rule',
    ),
    'my acknowledgements': toDo('Rules to accept', 'What a seller agrees to.', [
      'Terms of selling | Once a year',
      'Prohibited items | When the list changes',
      'Data protection | Before the first order',
    ]),
  },
  verification: {
    'what is missing': toDo('To get verified', 'What we still need from you.', [
      'Identity | A passport or identity card',
      'Address | A bill from the last three months',
      'Business register | For professional sellers',
    ]),
    'review time': howTo(
      'How long the check takes',
      'From upload to the badge.',
      [
        'Upload | Clear pictures of the documents.',
        'Check | Usually two working days.',
        'Badge | It appears on your profile.',
      ],
    ),
    'payout hold': list(
      'certificate',
      'Documents holding payouts',
      'Proof that is not accepted yet.',
      'No payout is held',
      {
        status: ['pending', 'rejected'],
        by: ['issuedAt'],
        as: 'detailed rows',
      },
    ),
  },
  permits: {
    'open categories': list(
      'category',
      'Categories to sell in',
      'Where anybody can list right away.',
      'No category is open',
      { status: ['visible'], by: ['position'], as: 'grid', count: 8 },
    ),
    'permits expiring': list(
      'certificate',
      'Permits running out',
      'Permits to renew, the soonest first.',
      'No permit runs out',
      { status: ['valid'], by: ['expiresAt'], as: 'rows' },
    ),
    'application state': groups(
      'certificate',
      'Applications by state',
      'Where your applications stand.',
      'You applied for nothing',
      ['status', 'State', 'Applications'],
    ),
  },
  'listing-quality': {
    'worst listings': list(
      'listing',
      'Listings to improve',
      'The ones seen least.',
      'Every listing does well',
      { status: ['live'], by: ['views'], as: 'table', count: 5 },
    ),
    'score trend': groups(
      'metric',
      'Quality by measure',
      'The measures behind the score.',
      'Nothing is measured',
      ['label', 'Measure', 'Value'],
      'value',
    ),
    'quick fixes': toDo(
      'Quick fixes',
      'Small changes that make a listing better.',
      [
        'Add more photos | Four or more sell faster',
        'Write a longer description | Say the condition and size',
        'Name the brand | People search for it',
      ],
    ),
  },
  'growth-advisor': {
    'missed sales': list(
      'listing',
      'Seen but not bought',
      'Listings many look at.',
      'Nothing is being missed',
      { status: ['live'], by: ['-views'], as: 'compact rows', count: 5 },
    ),
    'demand near you': list(
      'listing',
      'In demand now',
      'What people save the most.',
      'Nothing is in demand yet',
      { status: ['live'], by: ['-favorites'], as: 'grid', count: 4 },
    ),
    'price advice': worked(
      'Price advice',
      'What a lower price does to what you get.',
      [
        'price:Your price:money:120:1:100000',
        'cut:Reduce by %::5:0:50',
        'fee:Fee in %::8:0:30',
      ],
      ['next:New price:money', 'net:You get:money'],
      'const next = Math.round(price * (100 - cut)) / 100;\nconst net = Math.round(next * (100 - fee)) / 100;',
    ),
  },
  academy: {
    'recommended lesson': list(
      'course',
      'Lessons for you',
      'Courses for sellers, to start with.',
      'There are no courses yet',
      { status: ['published'], by: ['title'], as: 'grid', count: 3 },
    ),
    'certificate progress': far(
      'course',
      'Courses published',
      'How much of the academy is ready.',
      'No course yet',
      ['ready', 'in the works'],
      { done: ['published'] },
    ),
    'next webinar': list(
      'course',
      'New in the academy',
      'The newest courses.',
      'No new course',
      {
        status: ['published'],
        by: ['-publishedAt'],
        as: 'detailed rows',
        count: 2,
      },
    ),
  },
  holidays: {
    'shop closed soon': heads(
      'Going away?',
      'Set your holiday before you leave.',
      'Pause your listings and set a note, so buyers know when you are back.',
      'Set up holidays',
      'seller-success/holidays',
    ),
    'peak dates': table(
      'Busy days',
      'When to be ready.',
      'name:Occasion|days:Days to prepare:number|note:What to do',
      [
        'Spring cleaning | 14 | List early',
        'Back to school | 21 | Stock up',
        'December holidays | 30 | Set shipping deadlines',
      ],
    ),
    'affected orders': list(
      'listing',
      'Paused listings',
      'What is not for sale while you are away.',
      'Nothing is paused',
      { status: ['paused', 'reserved'], by: ['-publishedAt'], as: 'rows' },
    ),
  },
  'seller-support': {
    'open cases': list(
      'case',
      'Open cases',
      'Questions that are not solved yet.',
      'You have no open case',
      { status: ['open', 'new', 'waiting'], by: ['-updatedAt'], as: 'table' },
    ),
    'suggested answers': reading(
      'Before you write',
      'Answers to what sellers ask most.',
      [
        'When is money paid out? | Two days after the order is delivered.',
        'Can I change a price? | Yes, until somebody has bought it.',
        'What if a buyer does not pay? | The order is cancelled after three days.',
      ],
    ),
    'callback slot': until(
      'case',
      'Next answer due',
      'The time until you hear from us.',
      'No answer is due',
      'answerBy',
      'Open the case',
    ),
  },
  'fee-estimator': {
    'fee preview': worked(
      'Fee preview',
      'What is left after our fee.',
      ['price:Sale price:money:200:1:100000', 'rate:Fee in %::9:0:30'],
      ['fee:Our fee:money', 'net:You get:money'],
      'const fee = Math.round(price * rate) / 100;\nconst net = price - fee;',
    ),
    'take rate': list(
      'category',
      'Fees by category',
      'Which categories sell the most.',
      'No category is shown',
      { status: ['visible'], by: ['-listings'], as: 'table', count: 8 },
    ),
    'upcoming fee changes': reading(
      'Fees that change',
      'What is different from next month.',
      [
        'Auctions | The fee drops by one point.',
        'Featured listings | A flat fee replaces the share.',
        'Small sales | No fee below ten.',
      ],
    ),
  },
});
