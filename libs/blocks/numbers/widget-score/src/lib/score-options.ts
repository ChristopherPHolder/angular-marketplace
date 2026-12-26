import {
  anyNumber,
  defineOptions,
  listOf,
  text,
} from '@marketplace/core/configuration/util';

const PART = defineOptions({
  name: text('Something', 'What'),
  share: anyNumber({ standard: 50, min: 0, max: 100 }, 'Share in percent'),
  text: text('', 'Why'),
});

export const SCORE = defineOptions({
  title: text('Score', 'Heading'),
  parts: listOf(PART, 'What counts', {
    item: 'Part {number}',
    add: 'Add a part',
    remove: 'Remove this part',
  }),
  low: text('Not a good match', 'What a low score means'),
  fair: text('A fair match', 'What one from 50 means'),
  good: text('A very good match', 'What one from 75 means'),
});
