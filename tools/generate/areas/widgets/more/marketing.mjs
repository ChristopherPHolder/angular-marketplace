/** `marketing`: how campaigns, coupons and games are doing. */
import { spotlight } from '../../families/telling.mjs';
import { worklist, tally, countdown } from '../../families/company-work.mjs';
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
  'plan/running-campaigns': worklist({
    entity: 'marketing-campaign',
    doc: 'Campaigns that are out right now.',
    title: 'Running campaigns',
    empty: 'Nothing is running',
    status: ['running'],
    by: ['endsAt'],
    as: 'table',
  }),
  'campaigns/campaign-result': tally({
    entity: 'marketing-campaign',
    doc: 'What campaigns spent, by channel.',
    title: 'Spend by channel',
    empty: 'No campaign ran',
    by: ['channel'],
    part: 'Channel',
    value: 'Spent',
    sum: ['spent'],
  }),
  'contests/running-contest': countdown({
    entity: 'marketing-campaign',
    doc: 'The time until the contest closes.',
    title: 'Contest ends in',
    empty: 'No contest is running',
    when: ['endsAt'],
    linkLabel: 'Have a look',
    status: ['running'],
  }),
  'launches/launch-countdown': countdown({
    entity: 'marketing-campaign',
    doc: 'The time until the next launch.',
    title: 'Next launch',
    empty: 'No launch is planned',
    when: ['startsAt'],
    linkLabel: 'Have a look',
    status: ['scheduled'],
  }),
  'partners/partner-link': spotlight({
    entity: 'partner',
    doc: 'A partner and where they are.',
    title: 'Partner of the moment',
    empty: 'There are no partners',
    filters: "status: 'active'",
    with: "status: 'active'",
    words: '{{ one().about }}',
    path: 'marketing/partners',
    linkLabel: 'Open partner of the moment',
  }),
};
