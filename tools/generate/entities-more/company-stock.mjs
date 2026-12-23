/**
 * What the company keeps, buys and plans: papers, suppliers, the warehouse,
 * requisitions, recalls and budgets. What a field can have is explained in ../entities.mjs.
 */
import {
  choice,
  CITIES,
  COUNTRIES,
  date,
  flag,
  future,
  items,
  list,
  long,
  MADE_UP_MAIL,
  money,
  number,
  optional,
  past,
  percentage,
  picture,
  reference,
  status,
  system,
  text,
} from '../describe.mjs';

const own = { ...system, ...optional };
const PEOPLE = ['Ada Field', 'Milo Brandt', 'Noor Vale'];

/** What a document can be about: one more thing, whatever it is. */
const about = (kinds) => [
  choice('aboutKind', 'About what', kinds, optional),
  text('aboutId', 'About which one', {
    ...optional,
    examples: ['demo:1', 'demo:2'],
  }),
  text('aboutName', 'About', {
    ...own,
    examples: ['A-10401', 'Calder Schools', 'Eastmere'],
  }),
];

export default {
  document: {
    plural: 'documents',
    label: 'Document',
    labelMany: 'Documents',
    icon: 'file',
    title: 'title',
    sort: '-updatedAt',
    search: ['title', 'number', 'summary', 'aboutName', 'ownerName'],
    fields: [
      text('title', 'Title', {
        examples: [
          'Rental contract',
          'Our year',
          'How we handle returns',
          'Certificate of conformity',
        ],
      }),
      text('number', 'Document number', {
        ...system,
        examples: ['D-2001', 'D-2002'],
      }),
      choice('kind', 'Kind', {
        contract: ['Contract', 'primary'],
        certificate: ['Certificate', 'success'],
        policy: ['Policy', 'warning'],
        handbook: 'Handbook page',
        record: 'Record',
        report: ['Report', 'primary'],
      }),
      // Whoever says nothing keeps it to those who have to know.
      choice(
        'visibility',
        'Who can see it',
        {
          certain: ['Only certain people', 'danger'],
          company: ['Everybody who works here', 'warning'],
          'signed-in': ['Everybody with an account', 'primary'],
          everyone: ['Everyone', 'success'],
        },
        optional,
      ),
      list('readerIds', 'Who else can see it', {
        ...optional,
        entity: 'user',
        count: 2,
      }),
      long('summary', 'In short', {
        ...optional,
        examples: [
          'Prices are fixed for a year.',
          'What to do when a parcel comes back.',
        ],
      }),
      long('text', 'Text', {
        ...optional,
        examples: [
          'Both sides can end this with three months’ notice.',
          'Check it, grade it and put it back.',
        ],
      }),
      text('fileName', 'File', {
        ...optional,
        examples: ['contract-2026.pdf', 'certificate.pdf'],
      }),
      ...about({
        item: 'Item',
        company: 'Company',
        user: 'Person',
        store: 'Store',
      }),
      reference('ownerId', 'Looked after by', 'user', optional),
      number('version', 'Version', { ...system, range: [1, 6] }),
      money('amount', 'Amount', { ...optional, range: [200, 40000] }),
      date('startsAt', 'Valid from', { ...optional, days: [-300, -30] }),
      date('endsAt', 'Valid until', { ...optional, days: [10, 300] }),
      date('keepUntil', 'Keep until', { ...optional, days: [400, 3000] }),
      list('confirmedByIds', 'Confirmed by', {
        ...system,
        entity: 'user',
        count: 3,
      }),
      date('updatedAt', 'Updated', { ...system, ...past(200) }),
    ],
    statuses: status(
      ['draft', 'Draft', 'neutral', 'review final'],
      ['review', 'In review', 'warning', 'final draft'],
      ['final', 'Final', 'success', 'expired archived', false],
      ['expired', 'Expired', 'danger', 'final archived'],
      ['archived', 'Archived', 'neutral', 'deleted', false],
      ['deleted', 'Deleted', 'neutral'],
    ),
  },

  company: {
    plural: 'companies',
    label: 'Company',
    labelMany: 'Companies',
    icon: 'store',
    title: 'name',
    sort: 'name',
    search: ['name', 'number', 'city', 'contactName'],
    fields: [
      text('name', 'Name', {
        examples: [
          'Brookhaven Clinics',
          'Calder Schools',
          'Anchor & Drift Hotels',
        ],
      }),
      text('number', 'Company number', {
        ...system,
        examples: ['K-301', 'K-302'],
      }),
      text('taxNumber', 'Tax number', {
        ...optional,
        examples: ['XX 204 118 01', 'XX 204 118 02'],
      }),
      picture('logo', 'Logo', optional),
      choice('industry', 'Industry', {
        health: 'Health',
        education: 'Education',
        hospitality: 'Hotels and food',
        building: 'Building',
        retail: 'Retail',
        office: 'Office',
      }),
      reference('contactId', 'Contact', 'user'),
      reference('managerId', 'Looked after by', 'user', optional),
      list('memberIds', 'Who acts for them', { entity: 'user', count: 3 }),
      reference('addressId', 'Address', 'address', optional),
      text('city', 'City', { examples: CITIES }),
      long('note', 'Note', {
        ...optional,
        examples: ['Wants a stand near the entrance.', 'Visit once a quarter.'],
      }),
      date('since', 'With us since', { ...system, ...past(1500) }),
    ],
    statuses: status(
      ['prospect', 'Nothing agreed yet', 'primary', 'active ended'],
      ['active', 'Active', 'success', 'paused ended', false],
      ['paused', 'Quiet for now', 'warning', 'active ended'],
      ['ended', 'Ended', 'neutral'],
    ),
  },

  supplier: {
    plural: 'suppliers',
    label: 'Supplier',
    labelMany: 'Suppliers',
    icon: 'truck',
    title: 'name',
    sort: 'name',
    search: ['name', 'number', 'contactName', 'city', 'goods'],
    fields: [
      text('name', 'Name', {
        examples: [
          'Alderway Wholesale',
          'Brightwater Parts',
          'Cinderford Textiles',
        ],
      }),
      text('number', 'Supplier number', {
        ...system,
        examples: ['L-701', 'L-702'],
      }),
      picture('logo', 'Logo', optional),
      text('contactName', 'Contact', { examples: PEOPLE }),
      text('email', 'Email', { examples: MADE_UP_MAIL }),
      text('phone', 'Phone', {
        ...optional,
        examples: ['+00 555 0131', '+00 555 0132'],
      }),
      text('street', 'Street and number', {
        examples: ['12 Harbour Street', '4 Mill Lane'],
      }),
      text('city', 'City', { examples: CITIES }),
      text('country', 'Country', { examples: COUNTRIES }),
      list('goods', 'What they sell', {
        examples: ['Lamps', 'Spare parts', 'Packaging', 'Tools'],
      }),
      money('minimumOrder', 'Smallest order', { range: [50, 500] }),
      number('deliveryDays', 'Delivers within', {
        range: [2, 30],
        unit: 'day',
      }),
      number('paymentDays', 'Paid within', { range: [7, 60], unit: 'day' }),
      percentage('onTime', 'On time', { ...system, range: [70, 100] }),
      percentage('faulty', 'Faulty', { ...system, range: [0, 8] }),
      long('note', 'Note', {
        ...optional,
        examples: ['Closed in August.', 'Ask for the green list.'],
      }),
      date('since', 'Supplier since', { ...system, ...past(2000) }),
    ],
    statuses: status(
      ['proposed', 'Proposed', 'primary', 'approved blocked'],
      ['approved', 'Approved', 'success', 'paused blocked', false],
      ['paused', 'Paused', 'warning', 'approved blocked'],
      ['blocked', 'Blocked', 'danger', 'proposed', false],
    ),
  },

  'storage-place': {
    plural: 'storage-places',
    label: 'Storage place',
    labelMany: 'Storage places',
    icon: 'grid',
    title: 'code',
    sort: 'code',
    search: ['code', 'zone', 'storeName', 'note'],
    fields: [
      text('code', 'Place', {
        examples: ['A-01-1', 'A-01-2', 'B-02-1', 'C-03-3'],
      }),
      choice('zone', 'Zone', {
        shelf: ['Shelves', 'primary'],
        bulk: 'Large goods',
        cold: 'Cold room',
        locked: ['Locked room', 'warning'],
        'goods-in': ['Goods in', 'success'],
        dispatch: ['Dispatch', 'success'],
        returns: 'Returns',
        shop: 'Shop floor',
      }),
      reference('storeId', 'In which store', 'store', optional),
      number('capacity', 'Holds', { range: [80, 200] }),
      number('used', 'In it', { ...system, range: [0, 80] }),
      number('column', 'Column on the plan', { range: [1, 12] }),
      number('row', 'Row on the plan', { range: [1, 6] }),
      text('note', 'Note', {
        ...optional,
        examples: ['The lamp is broken', 'Only for pallets'],
      }),
    ],
    statuses: status(
      ['open', 'In use', 'success', 'blocked closed', false],
      ['blocked', 'Blocked', 'warning', 'open closed'],
      ['closed', 'Closed', 'neutral', 'open', false],
    ),
  },

  'stock-item': {
    plural: 'stock-items',
    label: 'Stock item',
    labelMany: 'Stock',
    icon: 'package',
    title: 'itemName',
    sort: 'itemName',
    search: ['itemName', 'itemNumber', 'placeName', 'storeName', 'batch'],
    fields: [
      reference('itemId', 'Item', 'item'),
      text('itemNumber', 'Item number', {
        ...system,
        examples: ['N-1001', 'N-1002'],
      }),
      reference('placeId', 'Place', 'storage-place'),
      reference('storeId', 'Store', 'store', optional),
      number('quantity', 'In stock', { range: [10, 60] }),
      number('reserved', 'Promised', { ...system, range: [0, 6] }),
      number('onOrder', 'On its way', { ...system, range: [0, 40] }),
      number('reorderAt', 'Reorder at', { range: [4, 12] }),
      number('reorderTo', 'Fill up to', { range: [20, 80] }),
      money('unitCost', 'Cost of one', { range: [5, 200] }),
      text('batch', 'Batch', { ...optional, examples: ['B-26-04', 'B-26-07'] }),
      date('bestBefore', 'Best before', { ...optional, ...future(300) }),
      date('countedAt', 'Last counted', { ...own, ...past(120) }),
      date('updatedAt', 'Updated', { ...system, ...past(30) }),
    ],
    statuses: status(
      ['available', 'Available', 'success', 'checking blocked', false],
      ['checking', 'Being checked', 'warning', 'available blocked written-off'],
      ['blocked', 'Blocked', 'danger', 'checking available written-off'],
      ['written-off', 'Written off', 'neutral'],
    ),
  },

  'purchase-order': {
    plural: 'purchase-orders',
    label: 'Purchase order',
    labelMany: 'Purchase orders',
    icon: 'receipt',
    title: 'number',
    sort: '-createdAt',
    search: ['number', 'supplierName', 'orderedByName', 'note'],
    fields: [
      text('number', 'Order number', {
        ...system,
        examples: ['B-6001', 'B-6002'],
      }),
      reference('supplierId', 'Supplier', 'supplier'),
      reference('orderedById', 'Ordered by', 'user'),
      reference('approvedById', 'Approved by', 'user', optional),
      items('lines', 'Goods', 'PurchaseOrderLine', [
        reference('itemId', 'Item', 'item'),
        number('quantity', 'Ordered', { range: [5, 40] }),
        number('received', 'Arrived', { range: [0, 5] }),
        money('price', 'Price of one', { range: [4, 120] }),
      ]),
      money('total', 'Total', { ...system, range: [80, 4000] }),
      reference('storeId', 'Deliver to', 'store', optional),
      long('note', 'Note', {
        ...optional,
        examples: ['Please deliver before noon.', 'Same as last time.'],
      }),
      long('answer', 'Why not', {
        ...optional,
        examples: ['Too many for this season.'],
      }),
      date('expectedAt', 'Expected', { days: [-4, 20] }),
      date('createdAt', 'Made', { ...system, days: [-60, -5] }),
      date('receivedAt', 'Arrived on', { ...own, ...past(4) }),
    ],
    statuses: status(
      ['draft', 'Draft', 'neutral', 'waiting cancelled'],
      ['waiting', 'To approve', 'warning', 'approved draft cancelled'],
      ['approved', 'Approved', 'primary', 'ordered cancelled'],
      ['ordered', 'Ordered', 'primary', 'partly-received received cancelled'],
      ['partly-received', 'Partly here', 'warning', 'received'],
      ['received', 'Received', 'success'],
      ['cancelled', 'Cancelled', 'neutral'],
    ),
  },

  'supplier-price': {
    plural: 'supplier-prices',
    label: 'Supplier price',
    labelMany: 'Supplier prices',
    icon: 'tag',
    title: '{itemName}, {supplierName}',
    sort: 'itemName',
    search: ['itemName', 'supplierName', 'supplierCode', 'note'],
    fields: [
      reference('supplierId', 'Supplier', 'supplier'),
      reference('itemId', 'Item', 'item'),
      text('supplierCode', 'Their item number', {
        ...optional,
        examples: ['AW-118', 'BP-204'],
      }),
      money('price', 'Price of one', { range: [4, 400] }),
      number('minimumQuantity', 'From this many', { range: [1, 50] }),
      number('deliveryDays', 'Delivers within', {
        range: [2, 30],
        unit: 'day',
      }),
      flag('preferred', 'Buy here first'),
      date('validUntil', 'Valid until', { ...optional, ...future(300) }),
      long('note', 'Note', {
        ...optional,
        examples: ['Cheaper by the pallet.', 'Price fixed until spring.'],
      }),
      date('updatedAt', 'Updated', { ...system, ...past(90) }),
    ],
    statuses: status(
      ['asked', 'Asked for', 'neutral', 'offered ended'],
      ['offered', 'Offered', 'primary', 'agreed ended'],
      ['agreed', 'Agreed', 'success', 'ended', false],
      ['ended', 'No longer valid', 'neutral', 'asked', false],
    ),
  },

  'stock-movement': {
    plural: 'stock-movements',
    label: 'Stock movement',
    labelMany: 'Stock movements',
    icon: 'truck',
    title: '{stockItemName}',
    sort: '-movedAt',
    search: ['stockItemName', 'byName', 'reason'],
    fields: [
      reference('stockItemId', 'Stock', 'stock-item'),
      choice('kind', 'Kind', {
        received: ['Goods in', 'success'],
        sold: ['Sold', 'primary'],
        moved: 'Moved',
        counted: ['Counted', 'warning'],
        returned: 'Returned',
        'written-off': ['Written off', 'danger'],
      }),
      number('quantity', 'How many', { range: [1, 20] }),
      reference('byId', 'Who did it', 'user'),
      reference('fromPlaceId', 'From', 'storage-place', optional),
      reference('toPlaceId', 'To', 'storage-place', optional),
      long('reason', 'Why', {
        ...optional,
        examples: ['Dropped from the shelf.', 'Made room for the season.'],
      }),
      date('movedAt', 'When', { days: [-90, 0] }),
    ],
    statuses: status(
      ['planned', 'Planned', 'primary', 'done cancelled'],
      ['done', 'Done', 'success'],
      ['cancelled', 'Cancelled', 'neutral'],
    ),
  },

  requisition: {
    plural: 'requisitions',
    label: 'Requisition',
    labelMany: 'Requisitions',
    icon: 'receipt',
    title: 'title',
    sort: '-createdAt',
    search: ['title', 'requesterName', 'companyName', 'listingName', 'reason'],
    fields: [
      text('title', 'What is needed', {
        examples: ['Lamps for the reading room', 'A second workbench'],
      }),
      reference('requesterId', 'Asked by', 'user'),
      reference('companyId', 'For', 'company'),
      reference('listingId', 'Offer', 'listing', optional),
      number('quantity', 'How many', { range: [1, 30] }),
      money('unitPrice', 'Price of one', { range: [10, 500] }),
      money('total', 'Total', { ...system, range: [10, 15000] }),
      long('reason', 'Why', {
        ...optional,
        examples: ['The old one broke.', 'We have three new people.'],
      }),
      reference('approverId', 'Decided by', 'user', optional),
      long('answer', 'Why not', {
        ...optional,
        examples: ['Not before next quarter.'],
      }),
      date('neededBy', 'Needed by', { ...optional, days: [3, 60] }),
      date('createdAt', 'Asked on', { ...system, ...past(60) }),
    ],
    statuses: status(
      ['draft', 'Draft', 'neutral', 'waiting cancelled'],
      ['waiting', 'To approve', 'warning', 'approved rejected draft cancelled'],
      ['approved', 'Approved', 'success', 'ordered cancelled'],
      ['rejected', 'Declined', 'danger', 'draft', false],
      ['ordered', 'Ordered', 'primary'],
      ['cancelled', 'Cancelled', 'neutral'],
    ),
  },

  recall: {
    plural: 'recalls',
    label: 'Recall',
    labelMany: 'Recalls',
    icon: 'warning',
    title: 'title',
    sort: '-startedAt',
    search: ['title', 'number', 'itemName', 'reason'],
    fields: [
      text('title', 'Title', {
        examples: ['Loose handle on a pan', 'Cable can overheat'],
      }),
      text('number', 'Recall number', {
        ...system,
        examples: ['R-401', 'R-402'],
      }),
      reference('itemId', 'Item', 'item'),
      choice('risk', 'Risk', {
        low: 'Low',
        serious: ['Serious', 'warning'],
        dangerous: ['Dangerous', 'danger'],
      }),
      long('reason', 'What is wrong', {
        examples: ['A screw can come loose.', 'The plug can get hot.'],
      }),
      long('instructions', 'What to do', {
        ...optional,
        examples: ['Stop using it and bring it back.'],
      }),
      choice('remedy', 'What people get', {
        refund: 'Money back',
        replace: 'A new one',
        repair: 'Repair',
      }),
      list('batches', 'Batches', { examples: ['B-26-04', 'B-26-07'] }),
      number('sold', 'Sold', { ...optional, range: [10, 400] }),
      number('returned', 'Came back', { ...system, range: [0, 10] }),
      reference('ownerId', 'Looked after by', 'user', optional),
      date('startedAt', 'Started', { ...own, ...past(200) }),
    ],
    statuses: status(
      ['draft', 'Draft', 'neutral', 'open cancelled'],
      ['open', 'Running', 'danger', 'done'],
      ['done', 'Done', 'success'],
      ['cancelled', 'Cancelled', 'neutral'],
    ),
  },

  budget: {
    plural: 'budgets',
    label: 'Budget',
    labelMany: 'Budgets',
    icon: 'chart',
    title: 'title',
    sort: 'title',
    search: ['title', 'team', 'companyName', 'ownerName'],
    fields: [
      text('title', 'Name', {
        examples: ['Office supplies', 'Workshop tools', 'Travel'],
      }),
      reference('companyId', 'Company', 'company'),
      text('team', 'Team', {
        ...optional,
        examples: ['Front desk', 'Workshop', 'Teaching'],
      }),
      choice('period', 'Per', {
        month: 'Month',
        quarter: 'Quarter',
        year: 'Year',
      }),
      money('amount', 'Budget', { range: [500, 20000] }),
      money('spent', 'Spent', { ...system, range: [0, 15000] }),
      percentage('warnAt', 'Warn at', { range: [60, 90] }),
      reference('ownerId', 'Looked after by', 'user'),
      date('startsAt', 'From', { days: [-90, 0] }),
      date('endsAt', 'Until', { days: [30, 300] }),
    ],
    statuses: status(
      ['planned', 'Planned', 'primary', 'active archived'],
      ['active', 'In use', 'success', 'closed', false],
      ['closed', 'Closed', 'neutral', 'archived', false],
      ['archived', 'Archived', 'neutral'],
    ),
  },
};
