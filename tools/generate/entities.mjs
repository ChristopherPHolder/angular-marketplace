/**
 * What the platform knows about, as data. Everything generated about entities
 * starts here: their models, their views, the sources and the areas' pages.
 *
 *   import { ENTITIES, entityOf } from './entities.mjs';
 *   entityOf('listing').plural        // 'listings', in addresses
 *   entityOf('listing').contextKey    // 'listingId'
 *   entityOf('listing').title         // 'title', or a pattern such as '{street}, {city}'
 *   entityOf('listing').fields        // [{ name, label, kind, … }], without `id` and `status`
 *   entityOf('listing').statuses      // [{ value, label, tone, next, open }], or undefined
 *
 * `also` names lists that a filter on another field looks in as well: `{ topic: 'moreTopics' }`.
 *
 * A field has:
 *   name, label   the property, and what people read (goes through the `text` pipe)
 *   kind          text, long-text, number, percentage, rating, money, date, choice, flag,
 *                 list (of texts), record (its shape is up to an area), reference, picture, pictures, attributes, coordinates,
 *                 object (one nested thing), items (several) or
 *                 format (a type written by hand in another library)
 *   optional      may be missing
 *   system        set by whoever answers, so it isn't part of a draft
 *   options       of a choice: [{ value, label, tone }]
 *   entity        of a reference: which one. `nameField` is the property that holds its name
 *   type, from, read, sample   of a format: its interface, the library with it and its reader, and one
 *   many, words   of a format: there are several, and what gives the words in it for a search
 *   type, fields  of an object or items: the name of its interface, and its own fields
 *   examples, range, days   believable values. `days` are from now, `range` includes both ends
 */
import { COMPANY_ENTITIES } from './company/entities.mjs';
import { EVENTS_ENTITIES } from './events/entities.mjs';
import { MARKETING_ENTITIES } from './marketing/entities.mjs';
import { BLOCKS, CONTENT_ENTITIES } from './content/entities.mjs';
import { PLATFORM_ENTITIES } from './platform/entities.mjs';
import {
  attributes,
  choice,
  CITIES,
  coordinates,
  COUNTRIES,
  date,
  flag,
  format,
  future,
  items,
  list,
  long,
  MADE_UP_MAIL,
  money,
  number,
  object,
  optional,
  past,
  percentage,
  picture,
  pictures,
  rating,
  reference,
  status,
  system,
  text,
} from './describe.mjs';
import { readdirSync } from 'node:fs';
import { camel, pascal } from './names.mjs';

const DESCRIPTIONS = {
  user: {
    plural: 'users',
    label: 'Person',
    labelMany: 'People',
    icon: 'user',
    title: 'name',
    sort: 'name',
    // Everybody can search, and nobody should learn who has an account here.
    search: ['name', 'city'],
    neverFoundBy: ['email', 'phone'],
    count: 80,
    fields: [
      text('name', 'Name', {
        examples: ['Ada Field', 'Milo Brandt', 'Noor Vale'],
      }),
      text('email', 'Email', { ...optional, examples: MADE_UP_MAIL }),
      text('phone', 'Phone', {
        ...optional,
        examples: ['+00 555 0101', '+00 555 0144'],
      }),
      picture('picture', 'Picture', optional),
      choice('role', 'Role', {
        member: 'Member',
        seller: ['Seller', 'primary'],
        staff: ['Staff', 'warning'],
      }),
      text('city', 'City', { ...optional, examples: CITIES }),
      text('language', 'Language', { examples: ['en', 'de', 'es'] }),
      long('about', 'About', {
        ...optional,
        examples: [
          'Collects old maps and answers within a day.',
          'Looking for things that last.',
          'Weekend tinkerer with too many projects.',
        ],
      }),
      flag('verified', 'Identity checked', system),
      number('purchases', 'Purchases', {
        ...system,
        ...optional,
        range: [0, 40],
      }),
      date('joinedAt', 'Member since', { ...system, ...past(1500) }),
      date('lastSeenAt', 'Last seen', { ...system, ...optional, ...past(30) }),
    ],
    statuses: status(
      ['active', 'Active', 'success', 'blocked closed'],
      ['invited', 'Invited', 'neutral', 'active closed'],
      ['blocked', 'Blocked', 'danger', 'active closed'],
      ['closed', 'Closed', 'neutral'],
    ),
  },

  address: {
    plural: 'addresses',
    label: 'Address',
    labelMany: 'Addresses',
    icon: 'map-pin',
    title: '{street}, {city}',
    sort: 'label',
    search: ['label', 'recipient', 'street', 'postalCode', 'city'],
    count: 90,
    fields: [
      text('label', 'Name of this address', {
        examples: ['Home', 'Work', 'Workshop'],
      }),
      reference('userId', 'Belongs to', 'user'),
      text('recipient', 'Recipient', {
        examples: ['Ada Field', 'Milo Brandt'],
      }),
      text('street', 'Street and number', {
        examples: [
          '12 Harbour Street',
          '4 Mill Lane',
          '88 Orchard Road',
          '31 Station Square',
        ],
      }),
      text('extra', 'Floor, door or company', {
        ...optional,
        examples: ['2nd floor', 'Back entrance', 'Door 7'],
      }),
      text('postalCode', 'Postal code', {
        examples: ['10200', '44010', '80331'],
      }),
      text('city', 'City', { examples: CITIES }),
      text('country', 'Country', { examples: COUNTRIES }),
      text('phone', 'Phone', { ...optional, examples: ['+00 555 0122'] }),
      coordinates('coordinates', 'On the map', { ...optional }),
      choice('use', 'Used for', {
        delivery: ['Delivery', 'primary'],
        billing: 'Invoices',
        pickup: ['Pickup', 'success'],
      }),
      flag('preferred', 'Preferred'),
      text('instructions', 'For the driver', {
        ...optional,
        examples: ['Ring twice', 'Leave it with the neighbour'],
      }),
    ],
  },

  price: {
    plural: 'prices',
    label: 'Price',
    labelMany: 'Prices',
    icon: 'tag',
    title: 'note',
    sort: 'amount',
    search: ['note'],
    fields: [
      money('amount', 'Price', { range: [5, 900] }),
      money('before', 'Before', { ...optional, range: [900, 1200] }),
      choice('per', 'Per', {
        once: 'Once',
        hour: 'Hour',
        night: 'Night',
        week: 'Week',
        month: 'Month',
        year: 'Year',
        kilogram: 'Kilogram',
      }),
      text('note', 'Note', {
        examples: ['Price', 'Monthly rent', 'Starting price'],
      }),
      percentage('taxRate', 'Tax', { ...optional, range: [5, 25] }),
      flag('taxIncluded', 'Tax included'),
      flag('negotiable', 'Open to offers'),
      date('validUntil', 'Valid until', { ...optional, ...future(20) }),
    ],
  },

  metric: {
    plural: 'metrics',
    label: 'Number',
    labelMany: 'Numbers',
    icon: 'chart',
    title: 'label',
    sort: 'label',
    search: ['label', 'group', 'explanation'],
    count: 60,
    fields: [
      text('name', 'Technical name', {
        examples: ['visits', 'orders', 'revenue'],
      }),
      text('label', 'Name', {
        examples: [
          'Visits',
          'Orders',
          'Revenue',
          'Searches',
          'New sellers',
          'Offers made',
        ],
      }),
      choice('group', 'Topic', {
        traffic: ['Traffic', 'primary'],
        sales: ['Sales', 'success'],
        supply: 'Supply',
        service: ['Service', 'warning'],
        advertising: 'Advertising',
      }),
      long('explanation', 'What it counts', {
        examples: [
          'Counted once per person and day.',
          'Includes cancelled ones.',
        ],
      }),
      choice('unit', 'Counted in', {
        count: 'Pieces',
        money: 'Money',
        percent: 'Percent',
        seconds: 'Seconds',
      }),
      number('value', 'Now', { range: [40, 9000] }),
      number('before', 'Before', { ...optional, range: [40, 9000] }),
      number('target', 'Goal', { ...optional, range: [4000, 10000] }),
      choice('period', 'Period', {
        day: 'Day',
        week: 'Week',
        month: 'Month',
        quarter: 'Quarter',
      }),
      choice('goodWhen', 'Better when', { up: 'Higher', down: 'Lower' }),
      items(
        'points',
        'Over time',
        'MetricPoint',
        [
          date('at', 'Day', past(90)),
          number('value', 'Value', { range: [10, 400] }),
        ],
        { count: 12 },
      ),
      date('measuredAt', 'Measured', { ...system, ...past(2) }),
    ],
  },

  'media-asset': {
    plural: 'media-assets',
    label: 'File',
    labelMany: 'Files',
    icon: 'image',
    title: 'name',
    sort: '-uploadedAt',
    search: ['name', 'alt', 'folder', 'tags'],
    count: 120,
    fields: [
      text('name', 'File name', {
        examples: ['front.jpg', 'detail-2.jpg', 'opening-hours.pdf'],
      }),
      choice('kind', 'Kind', {
        image: ['Image', 'primary'],
        video: 'Video',
        document: 'Document',
        audio: 'Audio',
        model: '3D model',
      }),
      picture('picture', 'Preview', optional),
      // Kept when somebody edits a picture, so that nothing is lost.
      picture('original', 'As it was before', optional),
      text('address', 'Address', { ...system, examples: ['/media/front.jpg'] }),
      text('alt', 'Description', {
        ...optional,
        examples: ['Seen from the front', 'A close look at the surface'],
      }),
      text('credit', 'Made by', {
        ...optional,
        examples: ['Studio Fennel', 'Milo Brandt'],
      }),
      text('folder', 'Folder', { examples: ['Products', 'Guides', 'Banners'] }),
      list('tags', 'Tags', {
        examples: ['front', 'detail', 'outdoor', 'team'],
      }),
      number('bytes', 'Size', {
        range: [20000, 6000000],
        unit: 'byte',
      }),
      number('seconds', 'Length', {
        ...system,
        ...optional,
        range: [5, 300],
        unit: 'second',
      }),
      // A video keeps all of its film. Players start and stop here.
      number('clipStart', 'Starts at', { ...optional, unit: 'second' }),
      number('clipEnd', 'Stops at', { ...optional, unit: 'second' }),
      reference('ownerId', 'Uploaded by', 'user'),
      date('uploadedAt', 'Uploaded', { ...system, ...past(400) }),
    ],
    statuses: status(
      ['processing', 'Processing', 'neutral', 'ready rejected'],
      ['ready', 'Ready', 'success', 'archived', false],
      ['rejected', 'Rejected', 'danger', 'archived', false],
      ['archived', 'Archived', 'neutral', 'ready', false],
    ),
  },

  client: {
    plural: 'clients',
    label: 'Client',
    labelMany: 'Clients',
    icon: 'store',
    title: 'name',
    sort: 'name',
    search: ['name', 'contactName', 'contactEmail', 'country'],
    count: 60,
    fields: [
      text('name', 'Name', {
        examples: ['Alder Group', 'Fennel & Finch', 'Lumen Trade'],
      }),
      picture('logo', 'Logo', optional),
      text('contactName', 'Contact', { examples: ['Ada Field', 'Noor Vale'] }),
      text('contactEmail', 'Email', { examples: MADE_UP_MAIL }),
      text('country', 'Country', { examples: COUNTRIES }),
      choice('package', 'Package', {
        starter: 'Starter',
        growth: ['Growth', 'primary'],
        enterprise: ['Enterprise', 'success'],
      }),
      money('monthlyFee', 'Monthly fee', { range: [200, 9000] }),
      number('markets', 'Markets', { ...system, range: [1, 9] }),
      percentage('usage', 'Of its limits used', { ...system, range: [5, 110] }),
      date('signedAt', 'Client since', { ...system, ...past(1200) }),
      date('renewsAt', 'Renews', future(360)),
    ],
    statuses: status(
      ['trial', 'Trial', 'primary', 'active ended'],
      ['active', 'Active', 'success', 'paused ended'],
      ['paused', 'Paused', 'warning', 'active ended'],
      ['ended', 'Ended', 'neutral'],
    ),
  },

  market: {
    plural: 'markets',
    label: 'Market',
    labelMany: 'Markets',
    icon: 'globe',
    title: 'name',
    sort: 'name',
    search: ['name', 'address', 'clientName', 'country'],
    count: 60,
    fields: [
      text('name', 'Name', {
        examples: ['Alder Homes', 'Second Orbit', 'Harbour Goods'],
      }),
      reference('clientId', 'Client', 'client'),
      text('address', 'Web address', {
        examples: ['alder-homes.invalid', 'orbit.invalid'],
      }),
      picture('logo', 'Logo', optional),
      long('claim', 'In one sentence', {
        ...optional,
        examples: [
          'Good things from people nearby.',
          'Everything has a second life.',
        ],
      }),
      text('country', 'Country', { examples: COUNTRIES }),
      text('language', 'Language', { examples: ['en', 'de', 'es'] }),
      text('currency', 'Currency', { examples: ['EUR', 'CHF'] }),
      text('blueprint', 'Started from', {
        examples: ['Goods', 'Homes', 'Rentals'],
      }),
      list('modules', 'Switched on', {
        examples: [
          'purchase/bag',
          'purchase/offers',
          'listing/reviews',
          'search/map-search',
        ],
      }),
      number('listings', 'Listings', { ...system, range: [40, 90000] }),
      number('version', 'Version', { ...system, range: [1, 60] }),
      date('publishedAt', 'Last published', {
        ...system,
        ...optional,
        ...past(90),
      }),
    ],
    statuses: status(
      ['draft', 'Not open yet', 'neutral', 'live closed'],
      ['live', 'Open', 'success', 'maintenance closed'],
      ['maintenance', 'Maintenance', 'warning', 'live closed'],
      ['closed', 'Closed', 'neutral', 'live', false],
    ),
  },

  category: {
    plural: 'categories',
    label: 'Category',
    labelMany: 'Categories',
    icon: 'grid',
    title: 'name',
    sort: 'position',
    search: ['name', 'description', 'path'],
    count: 60,
    fields: [
      text('name', 'Name', {
        examples: ['New in', 'Nearly new', 'Under repair', 'Rare finds'],
      }),
      text('path', 'In the address', {
        examples: ['new-in', 'nearly-new', 'rare-finds'],
      }),
      reference('parentId', 'Part of', 'category', { ...optional }),
      reference('marketId', 'Market', 'market', system),
      long('description', 'Description', {
        ...optional,
        examples: [
          'Checked, cleaned and ready to go.',
          'Hard to find anywhere else.',
        ],
      }),
      picture('picture', 'Picture', optional),
      list('types', 'What it holds', { examples: ['item'] }),
      number('position', 'Position', { range: [1, 60] }),
      number('listings', 'Listings', { ...system, range: [0, 400] }),
      flag('featured', 'On the home page'),
    ],
    statuses: status(
      ['visible', 'Visible', 'success', 'hidden', false],
      ['hidden', 'Hidden', 'neutral', 'visible', false],
    ),
  },

  seller: {
    plural: 'sellers',
    label: 'Seller',
    labelMany: 'Sellers',
    icon: 'store',
    title: 'name',
    sort: '-rating',
    search: ['name', 'about', 'city', 'specialties'],
    count: 60,
    fields: [
      text('name', 'Name', {
        examples: ['Fennel & Finch', 'Harbour Supply', 'Studio Orrin'],
      }),
      reference('userId', 'Run by', 'user'),
      choice('kind', 'Kind', {
        private: 'Private',
        professional: ['Professional', 'primary'],
      }),
      picture('logo', 'Logo', optional),
      picture('cover', 'Cover picture', optional),
      long('about', 'About', {
        ...optional,
        examples: [
          'A family business since 1987. Everything is checked before it leaves.',
          'Small, careful and quick to answer.',
        ],
      }),
      list('specialties', 'Known for', {
        examples: [
          'Fast answers',
          'Careful packing',
          'Rare pieces',
          'Repairs',
          'Home delivery',
        ],
      }),
      // The seller chooses them, the best first.
      list('featuredIds', 'In the window', {
        ...optional,
        entity: 'listing',
        count: 3,
      }),
      // Whoever sells to earn money has to say whom buyers can turn to.
      text('legalName', 'Registered name', {
        ...optional,
        examples: ['Harbour Supply Ltd', 'Orrin Trading'],
      }),
      text('registrationNumber', 'Registration number', {
        ...optional,
        examples: ['HR 20418', 'FN 77120'],
      }),
      text('contactEmail', 'Email for buyers', {
        ...optional,
        examples: ['hello@harbour.invalid', 'shop@orrin.invalid'],
      }),
      text('contactPhone', 'Phone for buyers', {
        ...optional,
        examples: ['+43 1 5550143', '+49 30 5550172'],
      }),
      flag('contactByChat', 'Takes chats on that phone', optional),
      reference('addressId', 'Address', 'address', { ...optional }),
      text('city', 'City', { examples: CITIES }),
      rating('rating', 'Rating', { ...system, range: [3.4, 5] }),
      number('reviews', 'Reviews', { ...system, range: [0, 800] }),
      number('sales', 'Sales', { ...system, range: [0, 4000] }),
      number('answersWithin', 'Usually answers within', {
        ...system,
        range: [1, 48],
        unit: 'hour',
      }),
      flag('verified', 'Checked by us', system),
      date('joinedAt', 'Here since', { ...system, ...past(2500) }),
    ],
    statuses: status(
      ['pending', 'Waiting for approval', 'warning', 'active blocked'],
      ['active', 'Active', 'success', 'away blocked closed'],
      ['away', 'Away', 'neutral', 'active closed'],
      ['blocked', 'Blocked', 'danger', 'active closed'],
      ['closed', 'Closed', 'neutral'],
    ),
  },

  listing: {
    plural: 'listings',
    label: 'Listing',
    labelMany: 'Listings',
    icon: 'tag',
    title: 'title',
    sort: '-publishedAt',
    search: ['title', 'description', 'sellerName', 'categoryName'],
    count: 180,
    fields: [
      // One of the market's catalog, which also says what `attributes` can hold.
      text('type', 'Type', { examples: ['item'] }),
      text('title', 'Title', {
        examples: [
          'Comet 3',
          'Harbour loft',
          'Orrin workbench',
          'Fennel field kit',
        ],
      }),
      long('description', 'Description', {
        ...optional,
        examples: [
          'In very good condition and used with care. Everything shown is included.',
          'Barely used. We are moving and it has to find a new home.',
          'Checked by us and ready to go. Ask anything you want to know.',
        ],
      }),
      money('price', 'Price', { range: [20, 900] }),
      money('previousPrice', 'Before', { ...optional, range: [900, 1300] }),
      choice('per', 'Priced per', {
        once: 'Once',
        hour: 'Hour',
        night: 'Night',
        week: 'Week',
        month: 'Month',
        year: 'Year',
        kilogram: 'Kilogram',
      }),
      choice('saleMode', 'Sold by', {
        'fixed-price': ['Fixed price', 'primary'],
        offers: ['Offers welcome', 'success'],
        auction: ['Auction', 'warning'],
        rental: 'Rental',
        booking: 'Booking',
        contact: 'On request',
      }),
      reference('sellerId', 'Seller', 'seller'),
      reference('categoryId', 'Category', 'category'),
      attributes('attributes', 'Details'),
      pictures('pictures', 'Pictures'),
      text('videoAddress', 'Video', {
        ...optional,
        examples: ['/media/tour.mp4'],
      }),
      object('location', 'Location', 'ListingLocation', [
        text('city', 'City', { examples: CITIES }),
        text('country', 'Country', { examples: COUNTRIES }),
        coordinates('coordinates', 'On the map'),
      ]),
      number('quantity', 'Available', { range: [1, 12] }),
      rating('rating', 'Rating', { ...system, ...optional, range: [3, 5] }),
      number('reviews', 'Reviews', { ...system, range: [0, 120] }),
      number('views', 'Views', { ...system, range: [4, 6000] }),
      number('favorites', 'Saved', { ...system, range: [0, 300] }),
      number('bids', 'Bids', { ...system, range: [0, 24] }),
      date('endsAt', 'Ends', { ...optional, ...future(12) }),
      flag('sponsored', 'Sponsored', system),
      date('publishedAt', 'Published', { ...system, ...past(120) }),
    ],
    statuses: status(
      ['draft', 'Draft', 'neutral', 'review'],
      ['review', 'In review', 'warning', 'live rejected draft'],
      ['live', 'Live', 'success', 'reserved paused sold expired rejected'],
      ['reserved', 'Reserved', 'warning', 'live sold rejected'],
      ['paused', 'Paused', 'neutral', 'live draft rejected'],
      ['sold', 'Sold', 'neutral'],
      ['expired', 'Expired', 'neutral', 'live draft', false],
      ['rejected', 'Rejected', 'danger', 'draft', false],
    ),
  },

  collection: {
    plural: 'collections',
    label: 'Collection',
    labelMany: 'Collections',
    icon: 'bookmark',
    title: 'name',
    sort: '-updatedAt',
    search: ['name', 'description', 'curator'],
    count: 60,
    fields: [
      text('name', 'Name', {
        examples: [
          'Quiet mornings',
          'Small spaces',
          'First apartment',
          'Made to last',
        ],
      }),
      long('description', 'Description', {
        ...optional,
        examples: [
          'Picked by hand, renewed every week.',
          'For people who start from nothing.',
        ],
      }),
      picture('cover', 'Cover picture', optional),
      text('curator', 'Picked by', { examples: ['The editors', 'Ada Field'] }),
      choice('kind', 'Kind', {
        editorial: ['Picked by us', 'primary'],
        automatic: 'Automatic',
        seasonal: ['Seasonal', 'success'],
      }),
      list('listingIds', 'Listings', { entity: 'listing', count: 8 }),
      number('followers', 'Followers', { ...system, range: [3, 5000] }),
      flag('featured', 'On the home page'),
      date('updatedAt', 'Updated', { ...system, ...past(60) }),
    ],
    statuses: status(
      ['draft', 'Draft', 'neutral', 'published'],
      ['published', 'Published', 'success', 'archived', false],
      ['archived', 'Archived', 'neutral', 'published', false],
    ),
  },

  guide: {
    plural: 'guides',
    label: 'Guide',
    labelMany: 'Guides',
    icon: 'file',
    title: 'title',
    sort: '-publishedAt',
    search: ['title', 'summary', 'topic', 'tags', 'authorName'],
    // Looking for a topic finds what is about it as well.
    also: { topic: 'moreTopics' },
    count: 60,
    fields: [
      text('title', 'Title', {
        examples: [
          'What to check before you buy',
          'How to take pictures that sell',
          'Handing over in person',
        ],
      }),
      long('summary', 'In short', {
        examples: [
          'Ten minutes that save you a lot of trouble.',
          'A list to take along.',
        ],
      }),
      items('sections', 'Text', 'GuideSection', [
        text('heading', 'Heading', {
          examples: ['Before you start', 'What to look at', 'And then?'],
        }),
        long('text', 'Text', {
          examples: [
            'Take your time and write down what matters to you.',
            'Ask for the papers and compare the numbers.',
            'Agree on everything in writing, also between friends.',
          ],
        }),
      ]),
      // Blocks instead of sections, for those that somebody wrote in the editor.
      format('body', 'Content', { ...BLOCKS, ...optional }),
      picture('cover', 'Cover picture', optional),
      text('topic', 'Topic', {
        examples: ['Buying', 'Selling', 'Safety', 'Events'],
      }),
      list('moreTopics', 'Further topics', {
        ...optional,
        examples: ['Safety', 'Events'],
      }),
      list('tags', 'Tags', {
        ...optional,
        examples: ['papers', 'winter', 'first time', 'delivery'],
      }),
      choice('kind', 'Kind', {
        article: 'Article',
        checklist: ['Checklist', 'primary'],
        video: 'Video',
        event: ['Event', 'success'],
      }),
      text('authorName', 'Written by', {
        examples: ['Noor Vale', 'The editors'],
      }),
      number('minutes', 'Reading time', { range: [2, 14], unit: 'minute' }),
      date('startsAt', 'Starts', { ...optional, ...future(80) }),
      text('place', 'Place', {
        ...optional,
        examples: ['Eastmere Hall', 'Online'],
      }),
      number('views', 'Views', { ...system, range: [30, 9000] }),
      date('publishedAt', 'Published', {
        ...system,
        ...optional,
        ...past(300),
      }),
    ],
    statuses: status(
      ['draft', 'Draft', 'neutral', 'published'],
      ['published', 'Published', 'success', 'archived', false],
      ['archived', 'Archived', 'neutral', 'published', false],
    ),
  },

  review: {
    plural: 'reviews',
    label: 'Review',
    labelMany: 'Reviews',
    icon: 'star',
    title: 'title',
    sort: '-writtenAt',
    search: ['title', 'text', 'authorName', 'listingName'],
    count: 160,
    fields: [
      rating('rating', 'Rating', { range: [1, 5], whole: true }),
      text('title', 'Title', {
        examples: [
          'Exactly as described',
          'Better than expected',
          'Good, with one catch',
        ],
      }),
      long('text', 'Review', {
        examples: [
          'Quick answers, careful packing and no surprises.',
          'A small scratch nobody mentioned, but we found a fair solution.',
          'I would buy here again without thinking twice.',
        ],
      }),
      reference('authorId', 'Written by', 'user'),
      reference('listingId', 'About', 'listing'),
      reference('sellerId', 'Seller', 'seller'),
      pictures('pictures', 'Pictures', { count: 2 }),
      flag('verified', 'Bought here', system),
      number('helpful', 'Found helpful', { ...system, range: [0, 60] }),
      long('answer', 'Answer of the seller', {
        ...optional,
        examples: [
          'Thank you! Enjoy it.',
          'Sorry about that. We sent you a message.',
        ],
      }),
      date('writtenAt', 'Written', { ...system, ...past(500) }),
    ],
    statuses: status(
      ['pending', 'In review', 'warning', 'published rejected'],
      ['published', 'Published', 'success', 'hidden', false],
      ['hidden', 'Hidden', 'neutral', 'published', false],
      ['rejected', 'Rejected', 'danger'],
    ),
  },

  comment: {
    plural: 'comments',
    label: 'Comment',
    labelMany: 'Comments',
    icon: 'message',
    title: 'authorName',
    sort: '-writtenAt',
    search: ['text', 'authorName', 'guideName'],
    count: 40,
    fields: [
      long('text', 'Comment', {
        examples: [
          'This saved me an afternoon. Thank you!',
          'I would add one thing: ask for the papers first.',
          'Is there a list of this to print?',
        ],
      }),
      reference('authorId', 'Written by', 'user'),
      reference('guideId', 'About', 'guide'),
      date('writtenAt', 'Written', { ...system, ...past(200) }),
    ],
    statuses: status(
      ['published', 'Published', 'success', 'hidden', false],
      ['hidden', 'Hidden', 'neutral', 'published', false],
    ),
  },

  question: {
    plural: 'questions',
    label: 'Question',
    labelMany: 'Questions',
    icon: 'help',
    title: 'text',
    sort: '-askedAt',
    search: ['text', 'answer', 'askedByName', 'listingName'],
    count: 90,
    fields: [
      text('text', 'Question', {
        examples: [
          'Can I pick it up on a Sunday?',
          'Is the invoice included?',
          'Does it still have a warranty?',
        ],
      }),
      reference('askedById', 'Asked by', 'user'),
      reference('listingId', 'About', 'listing'),
      long('answer', 'Answer', {
        ...optional,
        examples: [
          'Yes, just send a message first.',
          'It is, and also the manual.',
        ],
      }),
      reference('answeredById', 'Answered by', 'user', { ...optional }),
      number('helpful', 'Found helpful', { ...system, range: [0, 30] }),
      date('askedAt', 'Asked', { ...system, ...past(200) }),
      date('answeredAt', 'Answered', { ...system, ...optional, ...past(100) }),
    ],
    statuses: status(
      ['open', 'Waiting for an answer', 'warning', 'answered hidden'],
      ['answered', 'Answered', 'success', 'hidden', false],
      ['hidden', 'Hidden', 'neutral', 'open', false],
    ),
  },

  booking: {
    plural: 'bookings',
    label: 'Booking',
    labelMany: 'Bookings',
    icon: 'calendar',
    title: 'listingName',
    sort: 'startsAt',
    search: ['listingName', 'guestName', 'note', 'place'],
    count: 90,
    fields: [
      reference('listingId', 'What', 'listing'),
      reference('guestId', 'Booked by', 'user'),
      choice('kind', 'Kind', {
        viewing: ['Viewing', 'primary'],
        reservation: ['Reservation', 'warning'],
        stay: 'Stay',
        appointment: 'Appointment',
      }),
      date('startsAt', 'Starts', { days: [-30, 60] }),
      date('endsAt', 'Ends', { days: [61, 70] }),
      number('people', 'People', { range: [1, 6] }),
      money('total', 'Total', { ...optional, range: [40, 900] }),
      money('deposit', 'Deposit', { ...optional, range: [20, 200] }),
      text('place', 'Meeting point', {
        examples: ['At the entrance', 'Reception', 'Video call'],
      }),
      long('note', 'Note', {
        ...optional,
        examples: ['We arrive by train.', 'Two of us are coming.'],
      }),
      date('bookedAt', 'Booked', { ...system, ...past(60) }),
    ],
    statuses: status(
      ['requested', 'Requested', 'warning', 'confirmed declined cancelled'],
      ['confirmed', 'Confirmed', 'success', 'completed cancelled missed'],
      ['completed', 'Completed', 'neutral'],
      ['declined', 'Declined', 'danger'],
      ['cancelled', 'Cancelled', 'neutral'],
      ['missed', 'Nobody came', 'danger'],
    ),
  },

  offer: {
    plural: 'offers',
    label: 'Offer',
    labelMany: 'Offers',
    icon: 'message',
    title: 'listingName',
    sort: '-madeAt',
    search: ['listingName', 'buyerName', 'message'],
    count: 90,
    fields: [
      reference('listingId', 'For', 'listing'),
      reference('buyerId', 'Made by', 'user'),
      reference('sellerId', 'Seller', 'seller'),
      money('amount', 'Offer', { range: [15, 800] }),
      money('askingPrice', 'Asking price', { ...system, range: [20, 900] }),
      money('counterAmount', 'Counter-offer', {
        ...optional,
        range: [18, 850],
      }),
      long('message', 'Message', {
        ...optional,
        examples: [
          'I can pick it up tomorrow.',
          'Would you take a little less?',
        ],
      }),
      date('madeAt', 'Made', { ...system, ...past(30) }),
      date('expiresAt', 'Valid until', future(5)),
    ],
    statuses: status(
      [
        'open',
        'Waiting for an answer',
        'warning',
        'countered accepted declined withdrawn expired',
      ],
      [
        'countered',
        'Counter-offer',
        'primary',
        'accepted declined withdrawn expired',
      ],
      ['accepted', 'Accepted', 'success', 'paid expired'],
      ['paid', 'Paid', 'success'],
      ['declined', 'Declined', 'danger'],
      ['withdrawn', 'Withdrawn', 'neutral'],
      ['expired', 'Expired', 'neutral'],
    ),
  },

  bid: {
    plural: 'bids',
    label: 'Bid',
    labelMany: 'Bids',
    icon: 'gavel',
    title: 'listingName',
    sort: '-placedAt',
    search: ['listingName', 'bidderName'],
    count: 140,
    fields: [
      reference('listingId', 'For', 'listing'),
      reference('bidderId', 'Placed by', 'user'),
      money('amount', 'Bid', { range: [20, 900] }),
      money('maximum', 'Goes up to', { ...optional, range: [900, 1200] }),
      flag('automatic', 'Placed automatically', system),
      number('position', 'Position', { ...system, range: [1, 9] }),
      date('placedAt', 'Placed', { ...system, ...past(6) }),
      date('endsAt', 'Auction ends', { ...system, ...future(6) }),
    ],
    statuses: status(
      ['leading', 'Highest bid', 'success', 'outbid won withdrawn'],
      ['outbid', 'Outbid', 'warning', 'lost withdrawn'],
      ['won', 'Won', 'success'],
      ['lost', 'Lost', 'neutral'],
      ['withdrawn', 'Withdrawn', 'neutral'],
    ),
  },

  order: {
    plural: 'orders',
    label: 'Order',
    labelMany: 'Orders',
    icon: 'package',
    title: 'number',
    sort: '-placedAt',
    search: ['number', 'buyerName', 'sellerName', 'lines'],
    count: 120,
    fields: [
      text('number', 'Order number', {
        ...system,
        examples: ['A-10234', 'A-10587', 'A-11002'],
      }),
      reference('buyerId', 'Buyer', 'user'),
      reference('sellerId', 'Seller', 'seller'),
      items('lines', 'Items', 'OrderLine', [
        reference('listingId', 'Listing', 'listing'),
        number('quantity', 'Quantity', { range: [1, 3] }),
        money('price', 'Price', { range: [10, 400] }),
        picture('picture', 'Picture', optional),
      ]),
      money('subtotal', 'Items', { ...system, range: [20, 900] }),
      money('delivery', 'Delivery', { ...system, range: [0, 20] }),
      money('tax', 'Of which tax', { ...system, range: [4, 180] }),
      money('total', 'Total', { ...system, range: [24, 920] }),
      reference('addressId', 'Delivered to', 'address'),
      choice('deliveryMode', 'Handover', {
        parcel: 'Parcel',
        freight: 'Freight',
        pickup: ['Pickup', 'success'],
        digital: ['Download', 'primary'],
      }),
      long('note', 'Note', {
        ...optional,
        examples: ['Please pack it as a present.'],
      }),
      date('placedAt', 'Ordered', { ...system, ...past(300) }),
      date('expectedAt', 'Arrives', { ...system, ...optional, ...future(9) }),
    ],
    statuses: status(
      ['placed', 'Ordered', 'neutral', 'paid cancelled'],
      ['paid', 'Paid', 'primary', 'preparing cancelled'],
      ['preparing', 'Being prepared', 'primary', 'shipped ready cancelled'],
      ['ready', 'Ready for pickup', 'warning', 'delivered cancelled'],
      ['shipped', 'On its way', 'primary', 'delivered'],
      ['delivered', 'Delivered', 'success', 'returned', false],
      ['returned', 'Returned', 'warning'],
      ['cancelled', 'Cancelled', 'neutral'],
    ),
  },

  shipment: {
    plural: 'shipments',
    label: 'Delivery',
    labelMany: 'Deliveries',
    icon: 'truck',
    title: 'trackingNumber',
    sort: '-sentAt',
    search: ['trackingNumber', 'carrier', 'orderName', 'events'],
    count: 90,
    fields: [
      text('trackingNumber', 'Tracking number', {
        examples: ['TR 4410 220', 'TR 9031 118'],
      }),
      reference('orderId', 'Order', 'order'),
      text('carrier', 'Carrier', {
        examples: ['Swift Parcel', 'Heavy Haul', 'Bike Courier'],
      }),
      choice('direction', 'Direction', {
        outbound: 'To the buyer',
        return: ['Coming back', 'warning'],
      }),
      reference('fromAddressId', 'From', 'address'),
      reference('toAddressId', 'To', 'address'),
      number('weight', 'Weight', { range: [1, 40], unit: 'kilogram' }),
      number('parcels', 'Parcels', { range: [1, 4] }),
      money('cost', 'Cost', { ...optional, range: [4, 80] }),
      items('events', 'Where it was', 'ShipmentEvent', [
        date('at', 'When', past(6)),
        text('place', 'Place', { examples: CITIES }),
        text('text', 'What happened', {
          examples: [
            'Picked up',
            'Sorted',
            'On the delivery vehicle',
            'Handed over',
          ],
        }),
      ]),
      date('sentAt', 'Sent', { ...optional, ...past(60) }),
      date('expectedAt', 'Arrives', { ...optional, ...future(6) }),
    ],
    statuses: status(
      ['preparing', 'Being prepared', 'neutral', 'sent cancelled'],
      ['sent', 'On its way', 'primary', 'out-for-delivery delayed returned'],
      ['delayed', 'Delayed', 'warning', 'out-for-delivery returned lost'],
      [
        'out-for-delivery',
        'Arrives today',
        'primary',
        'delivered delayed returned',
      ],
      ['delivered', 'Delivered', 'success'],
      ['returned', 'Sent back', 'warning'],
      ['lost', 'Lost', 'danger'],
      ['cancelled', 'Cancelled', 'neutral'],
    ),
  },

  payment: {
    plural: 'payments',
    label: 'Payment',
    labelMany: 'Payments',
    icon: 'credit-card',
    title: 'reference',
    sort: '-createdAt',
    search: ['reference', 'orderName', 'payerName', 'methodText'],
    count: 110,
    fields: [
      text('reference', 'Reference', {
        ...system,
        examples: ['P-88120', 'P-88431'],
      }),
      reference('orderId', 'Order', 'order', { ...optional }),
      reference('payerId', 'Paid by', 'user'),
      choice('purpose', 'For', {
        order: 'Order',
        deposit: ['Deposit', 'warning'],
        subscription: 'Subscription',
        'gift-card': ['Gift card', 'success'],
        auction: 'Auction',
      }),
      money('amount', 'Amount', { range: [10, 900] }),
      money('refunded', 'Refunded', { ...system, ...optional, range: [5, 50] }),
      choice('method', 'Paid with', {
        card: 'Card',
        'bank-transfer': 'Bank transfer',
        wallet: 'Wallet',
        'gift-card': 'Gift card',
        installments: 'Installments',
      }),
      text('methodText', 'Shown as', {
        examples: ['Card ending in 4242', 'Account ending in 881'],
      }),
      percentage('risk', 'Risk', { ...system, range: [0, 95] }),
      date('createdAt', 'Started', { ...system, ...past(300) }),
      date('settledAt', 'Settled', { ...system, ...optional, ...past(200) }),
    ],
    statuses: status(
      ['pending', 'In progress', 'neutral', 'authorized paid failed cancelled'],
      ['authorized', 'Reserved', 'primary', 'paid cancelled'],
      ['paid', 'Paid', 'success', 'partly-refunded refunded disputed', false],
      ['partly-refunded', 'Partly refunded', 'warning', 'refunded', false],
      ['refunded', 'Refunded', 'neutral'],
      ['disputed', 'Disputed', 'danger', 'paid refunded'],
      ['failed', 'Failed', 'danger', 'pending', false],
      ['cancelled', 'Cancelled', 'neutral'],
    ),
  },

  payout: {
    plural: 'payouts',
    label: 'Payout',
    labelMany: 'Payouts',
    icon: 'wallet',
    title: 'reference',
    sort: '-createdAt',
    search: ['reference', 'sellerName', 'accountText'],
    count: 80,
    fields: [
      text('reference', 'Reference', {
        ...system,
        examples: ['U-2201', 'U-2260'],
      }),
      reference('sellerId', 'Paid to', 'seller'),
      money('gross', 'Sales', { range: [100, 5000] }),
      money('fees', 'Fees', { ...system, range: [4, 300] }),
      money('amount', 'Paid out', { ...system, range: [90, 4700] }),
      number('orders', 'Orders', { ...system, range: [1, 90] }),
      text('accountText', 'Account', {
        examples: ['Account ending in 204', 'Account ending in 771'],
      }),
      choice('speed', 'Speed', {
        standard: 'Standard',
        instant: ['Instant', 'primary'],
      }),
      date('from', 'Sales from', { days: [-60, -31] }),
      date('to', 'Sales until', { days: [-30, -8] }),
      date('createdAt', 'Created', { ...system, days: [-7, -3] }),
      date('arrivesAt', 'Arrives', { ...optional, ...future(4) }),
    ],
    statuses: status(
      ['scheduled', 'Planned', 'neutral', 'sent held cancelled'],
      ['held', 'On hold', 'warning', 'scheduled cancelled'],
      ['sent', 'On its way', 'primary', 'paid failed'],
      ['paid', 'Arrived', 'success'],
      ['failed', 'Failed', 'danger', 'scheduled'],
      ['cancelled', 'Cancelled', 'neutral'],
    ),
  },

  invoice: {
    plural: 'invoices',
    label: 'Invoice',
    labelMany: 'Invoices',
    icon: 'receipt',
    title: 'number',
    sort: '-issuedAt',
    search: ['number', 'recipient', 'orderName'],
    count: 90,
    fields: [
      text('number', 'Invoice number', {
        ...system,
        examples: ['INV-3001', 'INV-3044'],
      }),
      reference('orderId', 'Order', 'order', { ...optional }),
      text('issuer', 'From', {
        examples: ['Fennel & Finch', 'Harbour Supply'],
      }),
      text('recipient', 'To', { examples: ['Ada Field', 'Alder Group'] }),
      choice('kind', 'Kind', {
        purchase: 'Purchase',
        fees: 'Fees',
        subscription: 'Subscription',
        'credit-note': ['Credit note', 'warning'],
      }),
      items('lines', 'Items', 'InvoiceLine', [
        text('text', 'Item', {
          examples: ['Item as ordered', 'Delivery', 'Monthly plan'],
        }),
        number('quantity', 'Quantity', { range: [1, 3] }),
        money('price', 'Price', { range: [10, 300] }),
      ]),
      money('net', 'Before tax', { ...system, range: [20, 800] }),
      money('tax', 'Tax', { ...system, range: [4, 160] }),
      money('total', 'Total', { ...system, range: [24, 960] }),
      percentage('taxRate', 'Tax rate', { range: [5, 25] }),
      date('issuedAt', 'Issued', { ...system, ...past(200) }),
      date('dueAt', 'Due', { days: [-10, 30] }),
      date('paidAt', 'Paid on', { ...optional, ...past(100) }),
    ],
    statuses: status(
      ['draft', 'Draft', 'neutral', 'open cancelled'],
      ['open', 'Open', 'warning', 'paid overdue cancelled'],
      ['overdue', 'Overdue', 'danger', 'paid cancelled'],
      ['paid', 'Paid', 'success'],
      ['cancelled', 'Cancelled', 'neutral'],
    ),
  },

  claim: {
    plural: 'claims',
    label: 'Claim',
    labelMany: 'Claims',
    icon: 'shield',
    title: 'subject',
    sort: '-openedAt',
    search: ['subject', 'description', 'orderName', 'openedByName'],
    count: 70,
    fields: [
      text('subject', 'What is wrong', {
        examples: [
          'It never arrived',
          'Not as described',
          'Damaged on the way',
          'A part is missing',
        ],
      }),
      long('description', 'What happened', {
        examples: [
          'The parcel was open and one part was gone.',
          'Tracking has said the same for two weeks.',
          'The color is different from the pictures.',
        ],
      }),
      choice('reason', 'Reason', {
        'not-arrived': ['Not arrived', 'warning'],
        'not-as-described': 'Not as described',
        damaged: ['Damaged', 'danger'],
        'changed-mind': 'Changed their mind',
        'unknown-payment': ['Unknown payment', 'danger'],
      }),
      choice('wish', 'What they want', {
        refund: 'Money back',
        'partial-refund': 'Part of the money',
        replacement: 'Another one',
        repair: 'Repair',
      }),
      reference('orderId', 'Order', 'order'),
      reference('openedById', 'Opened by', 'user'),
      money('amount', 'Amount', { range: [10, 600] }),
      pictures('evidence', 'Pictures', { count: 2 }),
      long('decision', 'Decision', {
        ...optional,
        examples: [
          'The buyer gets the money back.',
          'The seller sends the missing part.',
        ],
      }),
      date('openedAt', 'Opened', { ...system, ...past(90) }),
      date('answerBy', 'Answer until', { days: [-2, 6] }),
    ],
    statuses: status(
      [
        'open',
        'Open',
        'warning',
        'waiting-for-seller waiting-for-buyer decided withdrawn',
      ],
      [
        'waiting-for-seller',
        'Waiting for the seller',
        'warning',
        'waiting-for-buyer escalated decided',
      ],
      [
        'waiting-for-buyer',
        'Waiting for the buyer',
        'warning',
        'waiting-for-seller escalated decided withdrawn',
      ],
      [
        'escalated',
        'We are looking into it',
        'danger',
        'waiting-for-seller waiting-for-buyer decided',
      ],
      ['decided', 'Decided', 'success'],
      ['withdrawn', 'Withdrawn', 'neutral'],
    ),
  },

  promotion: {
    plural: 'promotions',
    label: 'Promotion',
    labelMany: 'Promotions',
    icon: 'gift',
    title: 'name',
    sort: 'endsAt',
    search: ['name', 'code', 'terms'],
    count: 60,
    fields: [
      text('name', 'Name', {
        examples: [
          'Welcome present',
          'Spring clearance',
          'Free delivery week',
          'For regulars',
        ],
      }),
      // Without one, the market itself gives it.
      reference('sellerId', 'Seller', 'seller', { ...optional }),
      text('code', 'Code', {
        ...optional,
        examples: ['WELCOME10', 'SPRING', 'FREESHIP'],
      }),
      choice('kind', 'Kind', {
        percentage: ['Percentage off', 'primary'],
        amount: 'Amount off',
        'free-delivery': ['Free delivery', 'success'],
        bundle: 'Bundle',
        reward: 'Reward',
      }),
      percentage('percentage', 'Off', { ...optional, range: [5, 50] }),
      money('amount', 'Amount off', { ...optional, range: [5, 40] }),
      money('minimum', 'From', { ...optional, range: [20, 100] }),
      long('terms', 'Terms', {
        ...optional,
        examples: [
          'Once per person. Not together with other codes.',
          'While there are some left.',
        ],
      }),
      number('used', 'Used', { ...system, range: [0, 400] }),
      number('limit', 'Limit', { ...optional, range: [400, 1000] }),
      date('startsAt', 'Starts', { days: [-60, 10] }),
      date('endsAt', 'Ends', { days: [11, 60] }),
    ],
    statuses: status(
      ['draft', 'Draft', 'neutral', 'planned active'],
      ['planned', 'Planned', 'primary', 'active ended'],
      ['active', 'Active', 'success', 'paused ended'],
      ['paused', 'Paused', 'warning', 'active ended'],
      ['ended', 'Ended', 'neutral'],
    ),
  },

  campaign: {
    plural: 'campaigns',
    label: 'Campaign',
    labelMany: 'Campaigns',
    icon: 'sparkles',
    title: 'name',
    sort: '-startsAt',
    search: ['name', 'advertiserName', 'audience'],
    count: 60,
    fields: [
      text('name', 'Name', {
        examples: ['Autumn push', 'New arrivals', 'Bring them back'],
      }),
      reference('advertiserId', 'Run by', 'seller'),
      choice('goal', 'Goal', {
        views: 'More views',
        sales: ['More sales', 'success'],
        messages: 'More messages',
        awareness: ['Be known', 'primary'],
      }),
      choice('placement', 'Shown', {
        'search-results': 'In search results',
        home: 'On the home page',
        'listing-page': 'Next to a listing',
        email: 'In emails',
      }),
      list('listingIds', 'Listings', { entity: 'listing', count: 3 }),
      reference('promotionId', 'Promotion', 'promotion', { ...optional }),
      picture('picture', 'Picture', optional),
      text('audience', 'For', {
        examples: [
          'Everyone nearby',
          'People who looked before',
          'New members',
        ],
      }),
      money('budget', 'Budget', { ...optional, range: [50, 3000] }),
      money('spent', 'Spent', { ...system, ...optional, range: [0, 50] }),
      number('impressions', 'Shown', {
        ...system,
        ...optional,
        range: [100, 90000],
      }),
      number('clicks', 'Clicks', { ...system, ...optional, range: [2, 2500] }),
      number('sales', 'Sales', { ...system, ...optional, range: [0, 80] }),
      date('startsAt', 'Starts', { days: [-60, 10] }),
      date('endsAt', 'Ends', { ...optional, days: [11, 60] }),
    ],
    statuses: status(
      ['draft', 'Draft', 'neutral', 'review'],
      ['review', 'In review', 'warning', 'running rejected'],
      ['running', 'Running', 'success', 'paused ended'],
      ['paused', 'Paused', 'warning', 'running ended'],
      ['rejected', 'Rejected', 'danger', 'draft'],
      ['ended', 'Ended', 'neutral'],
    ),
  },

  conversation: {
    plural: 'conversations',
    label: 'Conversation',
    labelMany: 'Conversations',
    icon: 'message',
    title: 'subject',
    sort: '-lastMessageAt',
    search: ['subject', 'startedByName', 'withName', 'messages'],
    count: 80,
    fields: [
      text('subject', 'About', {
        examples: [
          'Is it still available?',
          'Picking it up on Friday',
          'A question about the size',
        ],
      }),
      reference('startedById', 'Started by', 'user'),
      reference('withId', 'With', 'user'),
      reference('listingId', 'Listing', 'listing', { ...optional }),
      choice('kind', 'Kind', {
        private: 'Private',
        support: ['Support', 'primary'],
        forum: 'Forum',
        assistant: ['Assistant', 'success'],
      }),
      items('messages', 'Messages', 'ConversationMessage', [
        text('id', 'Id', { examples: ['1', '2', '3'] }),
        reference('authorId', 'Written by', 'user'),
        long('text', 'Message', {
          examples: [
            'Hello! Is it still available?',
            'Yes, it is. Would you like to see it?',
            'Friday after five would be perfect.',
            'Great, see you then.',
          ],
        }),
        date('sentAt', 'Sent', past(20)),
      ]),
      number('unread', 'Unread', { ...system, range: [0, 5] }),
      date('lastMessageAt', 'Last message', { ...system, ...past(20) }),
    ],
    statuses: status(
      ['open', 'Open', 'success', 'archived blocked'],
      ['archived', 'Archived', 'neutral', 'open', false],
      ['blocked', 'Blocked', 'danger', 'open', false],
    ),
  },

  notification: {
    plural: 'notifications',
    label: 'Notification',
    labelMany: 'Notifications',
    icon: 'bell',
    title: 'title',
    sort: '-sentAt',
    search: ['title', 'text', 'topic'],
    count: 100,
    fields: [
      text('title', 'Title', {
        examples: [
          'Your offer was accepted',
          'The price went down',
          'Your parcel arrives today',
        ],
      }),
      long('text', 'Text', {
        examples: [
          'You have 48 hours to pay.',
          'Something you saved costs less now.',
          'Somebody should be at home.',
        ],
      }),
      text('topic', 'Topic', {
        examples: ['offer.accepted', 'listing.price-dropped', 'order.shipped'],
      }),
      reference('recipientId', 'For', 'user'),
      choice('tone', 'Tone', {
        neutral: 'Neutral',
        success: ['Good news', 'success'],
        warning: ['Attention', 'warning'],
        danger: ['Problem', 'danger'],
      }),
      choice('channel', 'Sent by', {
        inbox: 'Inbox',
        email: 'Email',
        push: 'Push message',
        'text-message': 'Text message',
      }),
      text('link', 'Leads to', {
        ...optional,
        examples: ['orders/history', 'purchase/offers/my-offers'],
      }),
      date('sentAt', 'Sent', { ...system, ...past(40) }),
      date('readAt', 'Read', { ...optional, ...past(10) }),
    ],
    statuses: status(
      ['unread', 'New', 'primary', 'read archived'],
      ['read', 'Read', 'neutral', 'unread archived', false],
      ['archived', 'Archived', 'neutral', 'read', false],
    ),
  },

  'abuse-report': {
    plural: 'abuse-reports',
    label: 'Report',
    labelMany: 'Reports',
    icon: 'flag',
    title: 'subjectText',
    sort: '-reportedAt',
    search: ['subjectText', 'description', 'reportedByName', 'decision'],
    count: 70,
    fields: [
      text('subjectText', 'What is reported', {
        examples: [
          'A listing with copied pictures',
          'A person who asks for money outside',
        ],
      }),
      choice('subject', 'Reported', {
        listing: 'Listing',
        person: 'Person',
        message: 'Message',
        review: 'Review',
      }),
      reference('listingId', 'Listing', 'listing', { ...optional }),
      reference('reportedUserId', 'Person', 'user', { ...optional }),
      choice('reason', 'Reason', {
        fraud: ['Fraud', 'danger'],
        prohibited: ['Not allowed here', 'danger'],
        'wrong-information': ['Wrong information', 'warning'],
        offensive: ['Offensive', 'warning'],
        spam: 'Spam',
      }),
      long('description', 'What happened', {
        examples: [
          'The same pictures are on three other listings.',
          'They want to be paid by gift card.',
        ],
      }),
      reference('reportedById', 'Reported by', 'user'),
      choice('priority', 'Priority', {
        low: 'Low',
        normal: ['Normal', 'primary'],
        high: ['High', 'danger'],
      }),
      reference('handledById', 'Handled by', 'user', { ...optional }),
      long('decision', 'Decision', {
        ...optional,
        examples: ['The listing was taken down.', 'Nothing wrong with it.'],
      }),
      date('reportedAt', 'Reported', { ...system, ...past(60) }),
    ],
    statuses: status(
      ['open', 'Open', 'warning', 'investigating dismissed'],
      ['investigating', 'Being looked at', 'primary', 'action-taken dismissed'],
      ['action-taken', 'Acted on', 'success'],
      ['dismissed', 'Nothing found', 'neutral', 'open', false],
    ),
  },

  case: {
    plural: 'cases',
    label: 'Case',
    labelMany: 'Cases',
    icon: 'help',
    title: 'subject',
    sort: '-updatedAt',
    search: ['number', 'subject', 'text', 'openedByName'],
    count: 80,
    fields: [
      text('number', 'Case number', {
        ...system,
        examples: ['C-501', 'C-517'],
      }),
      text('subject', 'Subject', {
        examples: [
          'I can’t sign in',
          'Where is my refund?',
          'How do I change my address?',
        ],
      }),
      long('text', 'What it is about', {
        examples: [
          'I tried it twice and get the same message.',
          'It was announced last week, but nothing arrived.',
        ],
      }),
      choice('topic', 'Topic', {
        account: 'Account',
        order: 'Order',
        payment: 'Payment',
        listing: 'Listing',
        other: 'Something else',
      }),
      choice('priority', 'Priority', {
        low: 'Low',
        normal: ['Normal', 'primary'],
        urgent: ['Urgent', 'danger'],
      }),
      reference('openedById', 'Opened by', 'user'),
      reference('assigneeId', 'Handled by', 'user', { ...optional }),
      reference('conversationId', 'Conversation', 'conversation', {
        ...optional,
      }),
      rating('satisfaction', 'How it went', {
        ...optional,
        range: [1, 5],
        whole: true,
      }),
      date('openedAt', 'Opened', { ...system, days: [-90, -20] }),
      date('updatedAt', 'Updated', { ...system, ...past(19) }),
      date('answerBy', 'Answer until', { ...optional, days: [-1, 3] }),
    ],
    statuses: status(
      ['new', 'New', 'primary', 'open solved'],
      ['open', 'In progress', 'warning', 'waiting solved'],
      ['waiting', 'Waiting for an answer', 'neutral', 'open solved'],
      ['solved', 'Solved', 'success', 'open closed', false],
      ['closed', 'Closed', 'neutral'],
    ),
  },

  'source-connection': {
    plural: 'source-connections',
    label: 'Connected source',
    labelMany: 'Connected sources',
    icon: 'link',
    title: 'name',
    sort: 'name',
    search: ['name', 'source', 'lastError'],
    count: 60,
    fields: [
      text('name', 'Name', {
        examples: ['Our shop', 'Nightly file', 'Payments'],
      }),
      text('source', 'Source', {
        examples: ['commerce-platform', 'dealer-feed', 'payment-provider'],
      }),
      reference('marketId', 'Market', 'market'),
      list('provides', 'Answers for', {
        examples: ['listing', 'order', 'user', 'payment', 'review'],
      }),
      text('address', 'Address', {
        examples: ['https://shop.invalid/api', 'https://files.invalid/feed'],
      }),
      text('keyHint', 'Key', {
        ...system,
        ...optional,
        examples: ['Ends in 7f2a', 'Ends in c019'],
      }),
      choice('schedule', 'Asked', {
        live: ['Live', 'success'],
        hourly: 'Every hour',
        nightly: 'Every night',
      }),
      number('items', 'Things', { ...system, range: [10, 20000] }),
      percentage('successRate', 'Answers', { ...system, range: [70, 100] }),
      number('milliseconds', 'Takes', {
        ...system,
        range: [40, 1800],
        unit: 'millisecond',
      }),
      text('lastError', 'Last problem', {
        ...system,
        ...optional,
        examples: ['No answer in time', 'The key was refused'],
      }),
      date('lastRunAt', 'Last asked', { ...system, ...optional, ...past(2) }),
    ],
    statuses: status(
      ['setup', 'Being set up', 'neutral', 'connected off'],
      ['connected', 'Connected', 'success', 'failing off', false],
      ['failing', 'Has problems', 'danger', 'connected off'],
      ['off', 'Switched off', 'neutral', 'connected', false],
    ),
  },

  quote: {
    plural: 'quotes',
    label: 'Quote',
    labelMany: 'Quotes',
    icon: 'receipt',
    title: 'title',
    sort: 'total',
    search: ['title', 'provider', 'conditions'],
    count: 70,
    fields: [
      text('title', 'Title', {
        examples: [
          'Loan over 36 months',
          'Full cover',
          'Door to door',
          'Inspection on site',
        ],
      }),
      text('provider', 'From', {
        examples: ['Fairlane Finance', 'Calm Cover', 'Heavy Haul'],
      }),
      choice('kind', 'Kind', {
        loan: ['Loan', 'primary'],
        insurance: ['Insurance', 'success'],
        transport: 'Transport',
        inspection: 'Inspection',
        valuation: 'Valuation',
        paperwork: 'Paperwork',
      }),
      reference('customerId', 'For', 'user'),
      reference('listingId', 'About', 'listing', { ...optional }),
      money('total', 'Total', { range: [40, 6000] }),
      money('monthly', 'Per month', { ...optional, range: [9, 300] }),
      percentage('interest', 'Interest', { ...optional, range: [1, 9] }),
      number('months', 'Runs for', {
        ...optional,
        range: [6, 72],
        unit: 'month',
      }),
      list('includes', 'Includes', {
        examples: [
          'Pickup',
          'Insurance',
          'A written report',
          'Cancel any time',
        ],
      }),
      long('conditions', 'Conditions', {
        ...optional,
        examples: ['Subject to a short check.', 'Valid within the country.'],
      }),
      date('createdAt', 'Made', { ...system, ...past(20) }),
      date('validUntil', 'Valid until', future(30)),
    ],
    statuses: status(
      ['requested', 'Requested', 'neutral', 'offered declined'],
      ['offered', 'Offered', 'primary', 'accepted declined expired'],
      ['accepted', 'Accepted', 'success'],
      ['declined', 'Declined', 'danger'],
      ['expired', 'Expired', 'neutral', 'requested', false],
    ),
  },

  ...COMPANY_ENTITIES,
  ...EVENTS_ENTITIES,
  ...MARKETING_ENTITIES,
  ...CONTENT_ENTITIES,
  ...PLATFORM_ENTITIES,
};

/** By name. In the order of the plan, so each one only needs those before it. */
/** Further kinds of things, one file per group: `export default { '<entity>': { … } }`. */
const more = new URL('./entities-more/', import.meta.url);
for (const file of readdirSync(more).filter((name) => name.endsWith('.mjs'))) {
  Object.assign(DESCRIPTIONS, (await import(new URL(file, more))).default);
}

export const ENTITIES = Object.fromEntries(
  Object.entries(DESCRIPTIONS).map(([name, description]) => [
    name,
    {
      name,
      /** `AbuseReport` */
      typeName: pascal(name),
      /** `abuseReport` */
      propertyName: camel(name),
      /** For a variable: `case` can't be one, and stores have these words taken. */
      variable:
        {
          case: 'supportCase',
          market: 'tradingMarket',
          plan: 'chosenPlan',
          store: 'shop',
        }[name] ?? camel(name),
      /** What a page about one passes to its widgets: `{ abuseReportId: 'demo:3' }`. */
      contextKey: `${camel(name)}Id`,
      ...description,
    },
  ]),
);

export function entityOf(name) {
  const entity = ENTITIES[name];
  if (!entity) throw new Error(`entities.mjs doesn't describe "${name}"`);
  return entity;
}

/** What a person fills in, for forms and drafts. */
export const draftFields = ({ fields }) => fields.filter((one) => !one.system);

/** What a list can be narrowed down by with `filters`. */
export const filterFields = ({ fields }) =>
  fields.filter(({ kind }) => ['choice', 'flag', 'reference'].includes(kind));

/** What a list can be ordered by with `sort`. */
export const sortFields = ({ fields }) =>
  fields.filter(({ kind }) =>
    ['text', 'number', 'percentage', 'rating', 'money', 'date'].includes(kind),
  );
