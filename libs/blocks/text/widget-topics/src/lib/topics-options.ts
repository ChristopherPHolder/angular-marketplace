import {
  defineOptions,
  listOf,
  oneOf,
  text,
} from '@marketplace/core/configuration/util';

const TOPIC = defineOptions({
  title: text('A question', 'Heading'),
  text: text('And its answer.', 'Text'),
});

export const TOPICS = defineOptions({
  title: text('Good to know', 'Heading'),
  topics: listOf(TOPIC, 'Topics', {
    item: 'Topic {number}',
    add: 'Add a topic',
    remove: 'Remove this topic',
  }),
  as: oneOf(
    { accordion: 'Headings that open', boxes: 'A box for each' },
    'How they stand',
  ),
});
