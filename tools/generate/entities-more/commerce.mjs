/** What is sold again and again, lent out, insured and priced. What a field can have is explained in ../entities.mjs. */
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
  reference,
  status,
  system,
  text,
} from '../describe.mjs';

const own = { ...system, ...optional };
const PERIODS = {
  month: 'Monthly',
  quarter: 'Every three months',
  year: 'Yearly',
};

export default {
  plan: {
    plural: 'plans',
    label: 'Plan',
    labelMany: 'Plans',
    icon: 'tag',
    title: 'name',
    sort: 'name',
    search: ['name', 'summary'],
    count: 40,
    fields: [
      text('name', 'Name', {
        examples: ['Starter box', 'Family box', 'Repair care'],
      }),
      long('summary', 'In short', {
        ...optional,
        examples: ['Cancel whenever you like.', 'For people who order often.'],
      }),
      money('price', 'Price', { range: [4, 90] }),
      choice('period', 'Paid', PERIODS),
      list('features', 'What is in it', {
        examples: ['Free delivery', 'Priority help', 'Member prices'],
      }),
      number('trialDays', 'Free to try', { range: [0, 30], unit: 'day' }),
      number('subscribers', 'Subscribers', { ...system, range: [0, 900] }),
    ],
    statuses: status(
      ['draft', 'Draft', 'neutral', 'offered retired'],
      ['offered', 'On offer', 'success', 'retired', false],
      ['retired', 'No longer offered', 'neutral'],
    ),
  },

  subscription: {
    plural: 'subscriptions',
    label: 'Subscription',
    labelMany: 'Subscriptions',
    icon: 'calendar',
    title: '{planName}: {userName}',
    sort: 'nextAt',
    search: ['planName', 'userName'],
    fields: [
      reference('planId', 'Plan', 'plan'),
      reference('userId', 'Subscriber', 'user'),
      money('price', 'Price', { range: [4, 90] }),
      choice('period', 'Paid', PERIODS),
      number('quantity', 'How many', { range: [1, 4] }),
      date('nextAt', 'Next payment', future(30)),
      date('startedAt', 'Since', { ...system, ...past(500) }),
      number('payments', 'Payments so far', { ...system, range: [0, 24] }),
    ],
    statuses: status(
      ['trial', 'Trying it', 'primary', 'active cancelled'],
      ['active', 'Active', 'success', 'paused overdue cancelled'],
      ['paused', 'Paused', 'warning', 'active cancelled'],
      ['overdue', 'Payment failed', 'danger', 'active cancelled'],
      ['cancelled', 'Cancelled', 'neutral'],
    ),
  },

  asset: {
    plural: 'assets',
    label: 'Thing to lend',
    labelMany: 'Things to lend',
    icon: 'settings',
    title: 'name',
    sort: 'name',
    search: ['name', 'tag', 'storeName'],
    fields: [
      text('name', 'Name', {
        examples: ['Hammer drill', 'Projector', 'Party tent'],
      }),
      text('tag', 'Label number', { examples: ['AS-101', 'AS-102', 'AS-103'] }),
      choice('kind', 'Kind', {
        tool: ['Tool', 'primary'],
        transport: 'Transport',
        event: ['For events', 'success'],
        home: 'For the home',
      }),
      reference('storeId', 'Kept at', 'store', optional),
      picture('picture', 'Picture', optional),
      money('dayRate', 'Per day', { range: [5, 60] }),
      money('deposit', 'Deposit', { range: [60, 300] }),
      choice('condition', 'Condition', {
        new: ['Like new', 'success'],
        good: 'Good',
        worn: ['Worn', 'warning'],
      }),
      date('serviceDueAt', 'Service due', { ...optional, days: [-20, 200] }),
    ],
    statuses: status(
      ['available', 'Available', 'success', 'out workshop retired'],
      ['out', 'Lent out', 'primary', 'available workshop'],
      ['workshop', 'In the workshop', 'warning', 'available retired'],
      ['retired', 'Retired', 'neutral'],
    ),
  },

  rental: {
    plural: 'rentals',
    label: 'Rental',
    labelMany: 'Rentals',
    icon: 'calendar',
    title: '{assetName}: {userName}',
    sort: '-from',
    search: ['assetName', 'userName', 'damage'],
    fields: [
      reference('assetId', 'What', 'asset'),
      reference('userId', 'Who', 'user'),
      date('from', 'From', { days: [-30, 20] }),
      date('until', 'Until', { days: [21, 30] }),
      money('price', 'Price', { range: [10, 300] }),
      money('deposit', 'Deposit', { range: [60, 300] }),
      date('returnedAt', 'Returned', { ...optional, ...past(20) }),
      long('damage', 'Damage', {
        ...optional,
        examples: ['A scratch on the lid.', 'One pole is bent.'],
      }),
    ],
    statuses: status(
      ['reserved', 'Reserved', 'neutral', 'out cancelled'],
      ['out', 'Picked up', 'primary', 'late returned'],
      ['late', 'Late', 'danger', 'returned'],
      ['returned', 'Returned', 'success'],
      ['cancelled', 'Cancelled', 'neutral'],
    ),
  },

  cover: {
    plural: 'covers',
    label: 'Cover',
    labelMany: 'Covers',
    icon: 'shield',
    title: '{product}: {userName}',
    sort: 'endsAt',
    search: ['product', 'userName', 'listingName'],
    fields: [
      text('product', 'Insurance', {
        examples: ['Parcel cover', 'Breakage cover', 'Theft cover'],
      }),
      reference('userId', 'Insured person', 'user'),
      reference('listingId', 'For', 'listing', optional),
      money('premium', 'Premium', { range: [2, 80] }),
      money('insured', 'Insured up to', { range: [500, 5000] }),
      money('excess', 'Own share', { range: [0, 100] }),
      date('startsAt', 'From', past(300)),
      date('endsAt', 'Until', future(300)),
    ],
    statuses: status(
      ['quoted', 'Offered', 'neutral', 'active cancelled'],
      ['active', 'Covered', 'success', 'expired cancelled'],
      ['expired', 'Ran out', 'warning', 'active', false],
      ['cancelled', 'Cancelled', 'neutral'],
    ),
  },

  carrier: {
    plural: 'carriers',
    label: 'Carrier',
    labelMany: 'Carriers',
    icon: 'truck',
    title: 'name',
    sort: 'name',
    search: ['name', 'code', 'addressName'],
    count: 40,
    fields: [
      text('name', 'Name', {
        examples: ['Harbour Parcel', 'Northwind Freight', 'Cycle Couriers'],
      }),
      text('code', 'Short code', { examples: ['HBP', 'NWF', 'CYC'] }),
      reference('addressId', 'Depot', 'address', optional),
      list('services', 'Services', {
        examples: ['Standard', 'Express', 'Bulky goods'],
      }),
      list('countries', 'Delivers to', { examples: ['AT', 'DE', 'CH'] }),
      number('maxWeight', 'Heaviest parcel', {
        range: [10, 1000],
        unit: 'kilogram',
      }),
      percentage('onTime', 'On time', { ...system, range: [80, 100] }),
      flag('tracking', 'Parcels can be followed'),
    ],
    statuses: status(
      ['setup', 'Being set up', 'neutral', 'active ended'],
      ['active', 'In use', 'success', 'paused ended', false],
      ['paused', 'Paused', 'warning', 'active ended'],
      ['ended', 'Ended', 'neutral'],
    ),
  },

  'rate-card': {
    plural: 'rate-cards',
    label: 'Rate card',
    labelMany: 'Rate cards',
    icon: 'wallet',
    title: 'name',
    sort: 'name',
    search: ['name', 'carrierName', 'service'],
    fields: [
      text('name', 'Name', {
        examples: ['Small parcels', 'Pallets at home', 'Next day abroad'],
      }),
      reference('carrierId', 'Carrier', 'carrier'),
      text('service', 'Service', {
        examples: ['Standard', 'Express', 'Bulky goods'],
      }),
      choice('zone', 'Zone', {
        local: ['Local', 'success'],
        national: ['National', 'primary'],
        abroad: ['Abroad', 'warning'],
      }),
      money('base', 'Per parcel', { range: [3, 40] }),
      money('perKilo', 'Per kilogram', { range: [0, 3] }),
      number('leadDays', 'Takes', { range: [1, 8], unit: 'day' }),
      date('validFrom', 'Valid from', past(300)),
    ],
    statuses: status(
      ['draft', 'Draft', 'neutral', 'active retired'],
      ['active', 'In use', 'success', 'retired', false],
      ['retired', 'Retired', 'neutral'],
    ),
  },

  'price-list': {
    plural: 'price-lists',
    label: 'Price list',
    labelMany: 'Price lists',
    icon: 'tag',
    title: 'name',
    sort: 'name',
    search: ['name', 'companyName'],
    fields: [
      text('name', 'Name', {
        examples: ['Wholesale spring', 'Schools and clubs', 'Dealers abroad'],
      }),
      reference('companyId', 'For', 'company', optional),
      percentage('discount', 'Off the list price', { range: [0, 40] }),
      date('validFrom', 'Valid from', past(200)),
      date('validUntil', 'Valid until', { ...optional, ...future(200) }),
      items('entries', 'Prices', 'PriceListEntry', [
        text('product', 'Product', {
          examples: ['Desk lamp', 'City bicycle', 'Office chair'],
        }),
        money('price', 'Price', { range: [5, 600] }),
        number('from', 'From how many', { range: [1, 50] }),
      ]),
    ],
    statuses: status(
      ['draft', 'Draft', 'neutral', 'active'],
      ['active', 'In use', 'success', 'expired draft', false],
      ['expired', 'Expired', 'warning', 'draft', false],
    ),
  },

  catalog: {
    plural: 'catalogs',
    label: 'Catalog',
    labelMany: 'Catalogs',
    icon: 'file',
    title: 'name',
    sort: 'name',
    search: ['name', 'summary', 'companyName'],
    fields: [
      text('name', 'Name', {
        examples: ['Spring collection', 'Office basics', 'Spare parts'],
      }),
      long('summary', 'In short', {
        ...optional,
        examples: ['Picked for schools.', 'What sells all year.'],
      }),
      reference('companyId', 'Made for', 'company', optional),
      list('listingIds', 'What is in it', {
        examples: ['demo:1', 'demo:2', 'demo:3'],
        entity: 'listing',
        count: 3,
      }),
      choice('language', 'Language', {
        en: 'English',
        de: 'German',
        es: 'Spanish',
      }),
      date('validUntil', 'Valid until', { ...optional, ...future(300) }),
      date('updatedAt', 'Updated', { ...system, ...past(90) }),
    ],
    statuses: status(
      ['draft', 'Draft', 'neutral', 'published archived'],
      ['published', 'Published', 'success', 'draft archived', false],
      ['archived', 'Archived', 'neutral'],
    ),
  },

  reward: {
    plural: 'rewards',
    label: 'Reward',
    labelMany: 'Rewards',
    icon: 'tag',
    title: 'title',
    sort: 'points',
    search: ['title', 'description'],
    fields: [
      text('title', 'Title', {
        examples: [
          'Free delivery',
          'A coffee at the counter',
          'Ten off your next order',
        ],
      }),
      long('description', 'What you get', {
        ...optional,
        examples: ['Valid for one order.', 'Show it at any store.'],
      }),
      number('points', 'Points needed', { range: [50, 2000] }),
      picture('picture', 'Picture', optional),
      choice('kind', 'Kind', {
        voucher: ['Voucher', 'primary'],
        service: 'Service',
        goods: ['Goods', 'success'],
      }),
      number('stock', 'Left', { range: [1, 500] }),
      number('redeemed', 'Redeemed', { ...system, range: [0, 300] }),
      date('endsAt', 'Ends', { ...optional, ...future(200) }),
    ],
    statuses: status(
      ['draft', 'Draft', 'neutral', 'offered'],
      ['offered', 'On offer', 'success', 'paused gone', false],
      ['paused', 'Paused', 'warning', 'offered gone'],
      ['gone', 'Gone', 'neutral'],
    ),
  },
};
