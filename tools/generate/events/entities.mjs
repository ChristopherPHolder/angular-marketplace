/** Events, shows and courses. What a field can have is explained in ../entities.mjs. */
import {
  choice,
  date,
  flag,
  format,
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

/** A small hall, for tests. Real ones are in sources/made-up/world. */
const SMALL_HALL = {
  width: 12,
  depth: 10,
  parts: [
    {
      id: 'A',
      name: 'Stalls',
      kind: 'rows',
      at: { x: 6, y: 5 },
      rows: [
        { name: '1', seats: 6 },
        { name: '2', seats: 8 },
      ],
    },
    {
      id: 'S',
      name: 'Standing',
      kind: 'standing',
      at: { x: 6, y: 9 },
      outline: [
        { x: -4, y: -1 },
        { x: 4, y: -1 },
        { x: 4, y: 1 },
        { x: -4, y: 1 },
      ],
      capacity: 40,
    },
  ],
  landmarks: [
    {
      id: 'stage',
      kind: 'stage',
      at: { x: 6, y: 2 },
      outline: [
        { x: -3, y: -1 },
        { x: 3, y: -1 },
        { x: 3, y: 1 },
        { x: -3, y: 1 },
      ],
    },
  ],
};

export const EVENTS_ENTITIES = {
  venue: {
    plural: 'venues',
    label: 'Hall',
    labelMany: 'Halls',
    icon: 'map-pin',
    title: 'name',
    sort: 'name',
    search: ['name', 'city', 'description'],
    fields: [
      text('name', 'Name', {
        examples: ['Tidewater Hall', 'Old Mint Theatre', 'Westbrook Dome'],
      }),
      choice('kind', 'Kind', {
        theatre: ['Theatre', 'primary'],
        'concert-hall': 'Concert hall',
        arena: ['Arena', 'warning'],
        'conference-center': 'Conference center',
        'open-air': ['Open air', 'success'],
      }),
      text('city', 'City', {
        examples: ['Eastmere', 'Northfield', 'Westbrook'],
      }),
      reference('addressId', 'Address', 'address', optional),
      picture('picture', 'Picture', optional),
      long('description', 'About this hall', {
        ...optional,
        examples: [
          'Every seat has a view of the stage.',
          'A former mint with a glass roof.',
        ],
      }),
      format('plan', 'Seating plan', {
        type: 'HallPlan',
        from: '@marketplace/toolkit/hall-plan',
        read: 'readHallPlan',
        sample: SMALL_HALL,
      }),
      list('rooms', 'Rooms', { examples: ['Main hall', 'Studio', 'Foyer'] }),
      list('access', 'For everybody', {
        examples: ['Step-free entrance', 'Hearing loop', 'Lift to every floor'],
      }),
      number('capacity', 'People', { ...system, range: [60, 900] }),
      date('updatedAt', 'Updated', { ...system, ...past(200) }),
    ],
    statuses: status(
      ['draft', 'Draft', 'neutral', 'open'],
      ['open', 'Open', 'success', 'closed', false],
      ['closed', 'Closed', 'warning', 'open', false],
    ),
  },

  'venue-event': {
    plural: 'venue-events',
    label: 'Event',
    labelMany: 'Events',
    icon: 'calendar',
    title: 'title',
    sort: 'startsAt',
    search: ['title', 'subtitle', 'venueName'],
    fields: [
      text('title', 'Title', {
        examples: ['Low Tide', 'The Copper Row', 'A Winter’s Errand'],
      }),
      text('subtitle', 'Subtitle', {
        ...optional,
        examples: ['Two voices and a cello', 'The whole new record'],
      }),
      choice('kind', 'Kind', {
        concert: ['Concert', 'primary'],
        theatre: 'Theatre',
        conference: ['Conference', 'warning'],
        fair: ['Fair', 'success'],
        sport: 'Sport',
        party: 'Party',
      }),
      reference('venueId', 'Where', 'venue'),
      reference('managerId', 'Looked after by', 'user', optional),
      picture('picture', 'Picture', optional),
      long('description', 'What happens', {
        ...optional,
        examples: [
          'Doors open an hour before.',
          'With a break of twenty minutes.',
        ],
      }),
      date('doorsAt', 'Doors open', { ...optional, days: [1, 60] }),
      date('startsAt', 'Starts', { days: [1, 60] }),
      date('endsAt', 'Ends', { days: [61, 62] }),
      number('fromAge', 'From age', { ...optional, range: [6, 18] }),
      number('ticketsEach', 'Tickets per person', { range: [2, 8] }),
      /** Of what it cost, in percent. 100 is no profit for anybody. */
      number('resaleLimit', 'Resale up to', { range: [100, 110] }),
      items('zones', 'Prices', 'PriceZone', [
        text('id', 'Id', { examples: ['front', 'back'] }),
        text('name', 'Name', { examples: ['Front', 'Back'] }),
        text('color', 'Color', { examples: ['1', '2'] }),
        money('price', 'Price', { range: [20, 90] }),
        money('reduced', 'Reduced, with proof', {
          ...optional,
          range: [10, 19],
        }),
        list('places', 'Places', { examples: ['A', 'S'] }),
        text('includes', 'What is included', {
          ...optional,
          examples: ['A drink in the break'],
        }),
      ]),
      // Only for those who work on it, like everything about money below. A visitor's answer has none.
      items(
        'holds',
        'Held places',
        'PlaceHold',
        [
          text('id', 'Id', { examples: ['press', 'house'] }),
          text('name', 'For whom', { examples: ['Press', 'The house'] }),
          choice('reason', 'Why', {
            guests: 'Guests',
            press: 'Press',
            technology: 'Technology',
            sponsor: 'Sponsor',
            sale: 'Sold later',
            other: 'Another reason',
          }),
          list('places', 'Places', { examples: ['A/1/1', 'A/1/2'] }),
          date('until', 'Until', { ...optional, days: [1, 5] }),
          text('note', 'Note', {
            ...optional,
            examples: ['They answer until Friday'],
          }),
        ],
        optional,
      ),
      // Without saying why: sold, held or in somebody's basket.
      list('unavailable', 'Not available', {
        ...system,
        examples: ['A/2/1', 'A/2/2'],
      }),
      items(
        'left',
        'Room to stand',
        'RoomLeft',
        [
          text('partId', 'Where', { examples: ['S'] }),
          number('places', 'Left', { range: [3, 40] }),
        ],
        system,
      ),
      number('capacity', 'Places', { ...system, range: [60, 900] }),
      number('sold', 'Sold', { ...system, range: [10, 600] }),
      number('inside', 'Inside', { ...own, range: [0, 9] }),
      money('revenue', 'Income', { ...own, range: [400, 20000] }),
    ],
    statuses: status(
      ['draft', 'Draft', 'neutral', 'announced on-sale cancelled'],
      ['announced', 'Announced', 'primary', 'on-sale cancelled'],
      ['on-sale', 'On sale', 'success', 'paused over cancelled'],
      ['paused', 'Not on sale right now', 'warning', 'on-sale over cancelled'],
      ['over', 'Over', 'neutral'],
      ['cancelled', 'Cancelled', 'danger'],
    ),
  },

  season: {
    plural: 'seasons',
    label: 'Season ticket',
    labelMany: 'Season tickets',
    icon: 'bookmark',
    title: 'name',
    sort: '-startsAt',
    search: ['name', 'description', 'venueName'],
    fields: [
      text('name', 'Name', {
        examples: ['Friday concerts', 'Half a season', 'Four plays'],
      }),
      reference('venueId', 'Where', 'venue'),
      long('description', 'What you get', {
        ...optional,
        examples: [
          'The same seat every time.',
          'Pass it on when you can’t come.',
        ],
      }),
      list('eventIds', 'Events', { entity: 'venue-event', count: 3 }),
      percentage('discount', 'Less than single tickets', { range: [10, 30] }),
      number('atMost', 'At most', { ...optional, range: [40, 200] }),
      number('sold', 'Sold', { ...system, range: [4, 39] }),
      date('startsAt', 'Sold from', { days: [-60, -20] }),
      date('endsAt', 'Sold until', { days: [5, 40] }),
      date('keepSeatUntil', 'Keep your seat until', {
        ...optional,
        days: [1, 4],
      }),
    ],
    statuses: status(
      ['draft', 'Draft', 'neutral', 'on-sale'],
      ['on-sale', 'On sale', 'success', 'ended', false],
      ['ended', 'No longer sold', 'neutral', 'on-sale', false],
    ),
  },

  ticket: {
    plural: 'tickets',
    label: 'Ticket',
    labelMany: 'Tickets',
    icon: 'receipt',
    title: 'number',
    sort: '-bookedAt',
    search: ['number', 'code', 'holderName', 'placeName', 'eventName'],
    fields: [
      text('number', 'Ticket number', {
        ...system,
        examples: ['T-20001', 'T-20002'],
      }),
      // Whoever has it gets in, so only the owner and the people at the door see it.
      text('code', 'Code', { ...own, examples: ['7KQ2M9XW', '3HF8PZLD'] }),
      reference('eventId', 'Event', 'venue-event'),
      text('placeId', 'Place', { examples: ['A/1/1', 'A/1/2', 'A/2/3'] }),
      text('placeName', 'Where', {
        ...system,
        examples: ['Stalls, row 1, seat 1', 'Stalls, row 2, seat 3'],
      }),
      text('zoneName', 'Price group', {
        ...system,
        examples: ['Front', 'Back'],
      }),
      reference('buyerId', 'Bought by', 'user', optional),
      text('holderName', 'Name on it', {
        ...optional,
        examples: ['Ada Field', 'Milo Brandt'],
      }),
      choice('channel', 'Sold', {
        online: ['Online', 'primary'],
        door: ['At the door', 'warning'],
        guest: ['Guest list', 'success'],
        season: 'Season ticket',
      }),
      reference('seasonId', 'Part of', 'season', optional),
      money('price', 'Price', { ...system, range: [20, 90] }),
      date('bookedAt', 'Bought', { ...system, ...past(40) }),
      date('reservedUntil', 'Held until', { ...own, days: [0, 1] }),
      // Whoever knows it can pay for the places or let them go. Nobody has to sign in for that.
      text('holdCode', 'Hold', { ...own, examples: ['hold-1', 'hold-2'] }),
      date('enteredAt', 'Came in', { ...own, ...past(1) }),
      text('gate', 'Entrance', { ...own, examples: ['North', 'South'] }),
      money('askingPrice', 'Asks for', { ...optional, range: [20, 90] }),
      flag('needsProof', 'Reduced, with proof'),
      text('desk', 'Sold at', {
        ...own,
        examples: ['Main desk', 'Side entrance'],
      }),
      choice('paidWith', 'Paid with', { cash: 'Cash', card: 'Card' }, own),
    ],
    statuses: status(
      ['reserved', 'Held for a moment', 'warning', 'valid cancelled'],
      ['valid', 'Valid', 'success', 'inside offered cancelled'],
      ['offered', 'For resale', 'primary', 'valid cancelled'],
      ['inside', 'Inside', 'success', 'outside', false],
      ['outside', 'Went out', 'neutral', 'inside', false],
      ['cancelled', 'Cancelled', 'danger'],
    ),
  },
};
