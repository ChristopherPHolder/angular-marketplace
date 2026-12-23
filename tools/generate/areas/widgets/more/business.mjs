/** What people who buy for a company see at a glance. */
import { form } from '../../families/asking.mjs';
import { picker } from '../../families/choosing.mjs';
import { meter, tally, worklist } from '../../families/company-work.mjs';
import { records } from '../../families/reading.mjs';

export default {
  'today/company-spending': tally({
    entity: 'order',
    doc: 'What the company spent, by how far the orders are.',
    title: 'Company spending',
    by: ['status'],
    sum: ['total'],
    part: 'Orders',
    value: 'Spent',
    empty: 'Nothing has been ordered yet',
  }),
  'requisitions/my-purchase-requests': worklist({
    entity: 'requisition',
    doc: 'What somebody asked the company to buy, and where it stands.',
    title: 'My purchase requests',
    empty: 'You haven’t asked for anything yet',
    mine: ['requesterId'],
    by: ['-createdAt'],
    as: 'list',
    count: 5,
  }),
  'approvals/requests-to-approve': worklist({
    entity: 'requisition',
    doc: 'Purchase requests that wait for a yes or a no.',
    title: 'Waiting for your approval',
    empty: 'Nothing waits for your approval',
    status: ['waiting'],
    by: ['neededBy'],
    as: 'table',
  }),
  'team-budgets/budget-left': meter({
    entity: 'budget',
    doc: 'What of the budgets of this year is still free.',
    title: 'Budget left',
    done: ['active'],
    sum: ['spent'],
    whole: 'amount',
    reached: 'spent',
    open: 'left',
    empty: 'There are no budgets yet',
  }),
  'order-lists/reorder-in-one-step': picker({
    doc: 'Lists of what the company orders again and again.',
    title: 'Order it again',
    of: {
      entity: 'collection',
      label: 'one.name',
      note: "one.description ?? ''",
      seed: `{ collections: [collectionMother.build({ id: 'demo:1', name: 'Office basics' }), collectionMother.build({ id: 'demo:2', name: 'Workshop restock' })] }`,
      names: ['Office basics', 'Workshop restock'],
    },
    empty: 'There are no order lists yet',
    path: 'business/quick-order',
    next: 'Order from this list',
  }),
  'quick-order/quick-order': form({
    doc: 'For who knows the number: type it, say how many, and it is in the bag.',
    title: 'Quick order',
    text: 'Type the number of an item and how many you need.',
    fields: ['item:Item number:text!', 'quantity:How many:number!'],
    submit: 'Add to the bag',
    done: 'It is in your bag',
    free: true,
    injects: '  private readonly actions = inject(Actions);',
    send: `this.actions.run({ name: 'bag.add', params: { listingId: String(answers['item']), quantity: String(answers['quantity']) } })`,
    providers: ['provideActionsFake()'],
    testSent: `expect(TestBed.inject(ActionsFake).ran()).toMatchObject([{ name: 'bag.add' }]);`,
  }),
  'agreed-prices/your-price': records({
    doc: 'What the company pays for this, by how many it takes.',
    title: 'Your agreed price',
    attribute: { name: 'agreed-prices', label: 'Agreed prices' },
    columns:
      'from:From pieces:number|price:Price each:money|until:Agreed until:day',
    rows: [
      '1 | 49 | 2026-12-31',
      '10 | 44 | 2026-12-31',
      '50 | 39 | 2026-12-31',
    ],
    empty: 'There is no agreed price for this',
    rowDoc: 'A price from so many pieces on.',
  }),
  'spending/spending-by-team': tally({
    entity: 'metric',
    doc: 'Which team spent how much.',
    title: 'Spending by team',
    by: ['label'],
    sum: ['value'],
    part: 'Team',
    value: 'Spent',
    empty: 'No team has spent anything yet',
  }),
};
