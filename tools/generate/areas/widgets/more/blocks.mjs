/** `blocks`: forms, feeds, figures and the front of a shop, for any page. */
import { form } from '../../families/asking.mjs';
import { collection } from '../../families/collection.mjs';
import { chart } from '../../families/numbers.mjs';
import { explainer, facts, records } from '../../families/reading.mjs';
import { remap } from './shared/remap.mjs';

const grown = chart({
  doc: 'Numbers the market wants to show, as a picture.',
  title: 'How we have grown',
  measure: 'Orders',
  axis: 'Year',
  rows: ['2022 | 420', '2023 | 910', '2024 | 1700', '2025 | 2600'],
});

/** The same numbers as a line, as bars or as a donut. */
const chartBlock = Object.assign(
  (at) => {
    const made = grown(at);
    const { one } = made.designs;
    const label = `[label]="'Orders' | text"`;
    return {
      ...made,
      usual: 'line',
      designs: {
        line: one,
        bars: {
          doc: 'One bar for each, to compare them.',
          template: `<core-bar-chart ${label} [values]="points()" />`,
        },
        donut: {
          doc: 'Parts of a whole.',
          template: `<core-donut-chart ${label} [values]="points()" />`,
        },
      },
      tests: [
        `  it.each(['line', 'bars', 'donut'])('draws the numbers as “%s”', async (design) => {
    mount${at.name}({ design });

    expect(await screen.findByRole('table', { name: 'Orders' })).toBeInstanceOf(HTMLElement);
  });`,
      ],
    };
  },
  { attributes: grown.attributes },
);

export default {
  'questionnaires/survey': form({
    doc: 'A few questions about the market, to make it better.',
    title: 'Tell us what you think',
    text: 'Four short questions. Nobody is named in what we read.',
    free: true,
    fields: [
      'rating:How was your visit?:choice:Great/Fine/Poor!',
      'missing:What was missing?:long-text',
      'again:Would you come again?:yes-no',
    ],
    submit: 'Send answers',
    done: 'Thank you for telling us',
  }),
  'questionnaires/poll': form({
    doc: 'One question with a few answers to pick from.',
    title: 'Quick question',
    text: 'What should we add next?',
    free: true,
    fields: [
      'choice:Your pick:choice:More sellers/More photos/Faster delivery',
    ],
    submit: 'Vote',
    done: 'Your vote is in',
  }),
  'questionnaires/enquiry': form({
    doc: 'A message to the people who run the market.',
    title: 'Get in touch',
    text: 'We answer within two working days.',
    free: true,
    fields: [
      'name:Your name:text!',
      'email:Email address:email!',
      'message:Your message:long-text!',
    ],
    submit: 'Send message',
    done: 'Your message is with us',
  }),

  'feeds/activity-feed': collection({
    entity: 'review',
    doc: 'What people said lately.',
    title: 'What is happening',
    empty: 'It is quiet so far',
    sort: '-createdAt',
  }),
  'feeds/social-feed': collection({
    entity: 'guide',
    doc: 'Guides and stories from the people of the market.',
    title: 'From the community',
    empty: 'Nobody has written anything yet',
    sort: '-publishedAt',
    arrangements: { grid: 'grid', slider: 'carousel' },
  }),
  'feeds/live-stream': collection({
    entity: 'listing',
    doc: 'What has just been put up, newest first.',
    title: 'Just in',
    empty: 'Nothing new right now',
    sort: '-publishedAt',
    filters: "status: 'live'",
    with: "status: 'live'",
    count: 8,
  }),

  'numbers/figure-row': facts({
    doc: 'A few figures about the market, side by side.',
    title: 'In numbers',
    columns: 'name:What|value:Value|note:Note',
    rows: [
      'Sellers | 1,200 | From all over the region',
      'Orders a week | 3,400 | And rising',
      'Countries | 9 | We deliver to',
    ],
  }),
  'numbers/chart-block': chartBlock,

  'shopfronts/shop-header': remap(
    explainer({
      doc: 'The top of a shop: who it is and what they sell.',
      title: 'Welcome to our shop',
      rows: [
        'Who we are | A family workshop since 1998.',
        'What we sell | Furniture, repaired and new.',
      ],
    }),
    undefined,
    {
      'cover photo': [0, 'boxes'],
      video: [0, 'boxes'],
      'logo only': [0, 'accordion'],
    },
  ),
  'shopfronts/about-the-shop': explainer({
    doc: 'The story of the people behind the shop.',
    title: 'About the shop',
    rows: [
      'How it began | Two friends and a garage full of chairs.',
      'What we stand for | Repair first, replace only when we must.',
      'Where to find us | By the harbour, open on weekdays.',
    ],
  }),
  'shopfronts/shop-policies': explainer({
    doc: 'What applies to every order from this shop.',
    title: 'Shop policies',
    rows: [
      'Returns | Within fourteen days, for any reason.',
      'Delivery | Within three working days.',
      'Payment | By card, transfer or on pickup.',
    ],
  }),
  'shopfronts/shop-hours': records({
    doc: 'When the shop is open.',
    title: 'Opening hours',
    columns: 'days:Days|hours:Hours',
    rows: [
      'Monday to Friday | 09:00 to 18:00',
      'Saturday | 10:00 to 14:00',
      'Sunday | Closed',
    ],
  }),
};
