/** `company-site`: what the company tells about itself. */
import { finder } from '../../families/choosing.mjs';
import { goal } from '../../families/numbers.mjs';
import { spotlight } from '../../families/telling.mjs';

export default {
  'responsibility/climate-progress': goal({
    doc: 'How far the company is with the goal it set for the climate.',
    title: 'Our climate goal',
    of: {
      entity: 'metric',
      value: 'metric.value',
      first: true,
      with: 'value: 42',
    },
    example: 42,
    target: 100,
    reached: 'reached',
    open: 'to go',
    empty: 'No goal is set yet',
  }),
  'product-tour/feature-finder': finder({
    doc: 'Three questions that end in the part to look at first.',
    title: 'Which part suits you?',
    questions: [
      'What do you sell? | Single things; A range; Services',
      'How many of you work on it? | Just me; A few; A whole team',
      'What matters most? | Speed; Control; Reach',
    ],
    advice: [
      'Start with listings | Put things up and see what people ask.',
      'Add your team | Share the work and see who does what.',
      'Automate it | Let rules do what repeats.',
    ],
    path: 'company-site/pricing',
    linkLabel: 'See what it costs',
  }),
  'customers-stories/story-of-the-week': spotlight({
    entity: 'article',
    doc: 'One customer and what they did with the marketplace.',
    title: 'Story of the week',
    empty: 'No story yet',
    filters: "status: 'published'",
    sort: '-publishedAt',
    with: "status: 'published'",
    words: '{{ one().summary }}',
    linkLabel: 'Read the story',
    path: 'company-site/customers-stories',
  }),
};
