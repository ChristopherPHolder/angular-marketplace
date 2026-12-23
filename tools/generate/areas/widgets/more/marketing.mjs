/** `marketing`: how campaigns, coupons and games are doing. */
import { picker } from '../../families/choosing.mjs';
import { collection } from '../../families/collection.mjs';
import { checklist } from '../../families/reading.mjs';

export default {
  'newsletters/newsletter-result': collection({
    entity: 'message-template',
    doc: 'The newsletters that went out lately.',
    title: 'Latest newsletters',
    empty: 'No newsletter has been written yet',
    sort: '-updatedAt',
  }),
  'coupons/coupons-used': collection({
    entity: 'promotion',
    doc: 'The coupons that run, and how often they were used.',
    title: 'Coupons',
    empty: 'No coupon runs right now',
    filters: "status: 'active'",
    with: "status: 'active'",
  }),
  'spin-and-win/wheel-of-offers': picker({
    doc: 'Pick a slice of the wheel to see what it gives.',
    title: 'Spin the wheel',
    rows: [
      'Five percent | On your next order',
      'Free delivery | Once, any order',
      'A small gift | With your next parcel',
    ],
  }),
  'spin-and-win/scratch-card': picker({
    doc: 'Scratch one of three fields.',
    title: 'Scratch and win',
    rows: [
      'Left field | Ten percent off',
      'Middle field | Free delivery',
      'Right field | Try again tomorrow',
    ],
  }),
  'spin-and-win/advent-calendar': checklist({
    doc: 'One door a day, ticked off as it is opened.',
    title: 'Advent calendar',
    ticks: true,
    rows: [
      'Door one | Free delivery',
      'Door two | Five percent off',
      'Door three | A gift with your order',
      'Door four | Double points',
    ],
  }),
  'price-comparison/feed-health': collection({
    entity: 'source-connection',
    doc: 'Whether the price feeds answer.',
    title: 'Price feeds',
    empty: 'No feed is connected',
  }),
};
