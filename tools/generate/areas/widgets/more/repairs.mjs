/** What the workshop works on, and what something used is still worth. */
import { calculator } from '../../families/choosing.mjs';
import { tally, worklist } from '../../families/company-work.mjs';
import { progress } from '../../families/telling.mjs';
import { entityOf } from '../../about.mjs';

/** The first of these statuses the entity has, or its first one. */
const statusOf = (name, wanted) => {
  const all = entityOf(name).statuses.map(({ value }) => value);
  return wanted.find((one) => all.includes(one)) ?? all[0];
};

export default {
  'today/workshop-load': tally({
    entity: 'repair',
    doc: 'How many repairs are at which step.',
    title: 'Workshop load',
    by: ['status'],
    part: 'Step',
    value: 'Repairs',
    empty: 'The workshop has nothing to do',
  }),
  'intake/waiting-items': worklist({
    entity: 'repair',
    doc: 'What was taken in and nobody has looked at yet, the oldest first.',
    title: 'Waiting to be looked at',
    empty: 'Nothing waits to be looked at',
    status: ['received'],
    by: ['receivedAt'],
    as: 'rows',
  }),
  'grading/grades-this-month': tally({
    entity: 'listing',
    doc: 'How the items that were graded turned out.',
    title: 'Grades this month',
    key: "textIn(one.attributes['condition']) ?? '–'",
    part: 'Grade',
    value: 'Items',
    empty: 'Nothing has been graded yet',
  }),
  'jobs/repair-status': (at) =>
    progress({
      entity: 'repair',
      doc: 'The newest repair, and how far it is.',
      title: 'Repair status',
      empty: 'There is no repair at the moment',
      status: statusOf('repair', ['working']),
      next: {
        received: 'Somebody looks at it soon.',
        diagnosed: 'We know what is wrong. The repair comes next.',
        working: 'It is on the bench right now.',
        ready: 'Come and pick it up.',
      },
      linkLabel: 'See the repair',
    })(at),
  'estimates/estimates-to-approve': worklist({
    entity: 'quote',
    doc: 'Estimates that wait for a yes, the ones that run out first on top.',
    title: 'Estimates to approve',
    empty: 'No estimate waits for a yes',
    status: ['offered', 'requested'],
    by: ['validUntil'],
    as: 'table',
  }),
  'spare-parts/missing-parts': worklist({
    entity: 'stock-item',
    doc: 'Parts that are running short, the fewest first.',
    title: 'Missing parts',
    empty: 'All parts are there',
    // No source compares two fields, so this is done here.
    where: '({ quantity, reorderAt }) => quantity <= reorderAt',
    with: 'quantity: 2, reorderAt: 5',
    by: ['quantity'],
    as: 'table',
  }),
  'resale/resale-value': calculator({
    doc: 'What a repaired item can bring, after what it cost.',
    title: 'What is it worth after the repair?',
    fields: [
      'price:Price of a new one:money:600:20:5000:10',
      'share:Value for its grade:%:55:10:90',
      'parts:Spare parts:money:40:0:1000:5',
      'hours:Hours of work:h:1.5:0:20:0.5',
      'rate:Cost of an hour:money:45:10:150:5',
    ],
    results: [
      'left:What is left:money',
      'value:Selling price:money',
      'cost:Cost of the repair:money',
    ],
    body: `const value = (price * share) / 100;
const cost = parts + hours * rate;
const left = value - cost;`,
    other: { share: 70 },
    hint: 'When nothing is left, recycling is the better way.',
  }),
  'trade-in/trade-in-value': calculator({
    doc: 'About what the market gives for something used.',
    title: 'What can you get for it?',
    fields: [
      'price:What it cost new:money:400:20:5000:10',
      'years:Years you have had it:years:2:0:15',
      'condition:How good it looks:%:80:20:100:5',
    ],
    results: ['value:About what you get:money', 'lost:Value it lost:money'],
    body: `// A fifth of the value goes with every year, and never below a tenth.
const value = Math.max(price * 0.1, price * 0.8 ** years * (condition / 100) * 0.8);
const lost = price - value;`,
    other: { years: 5 },
    hint: 'The exact offer comes after we have seen it.',
  }),
};
