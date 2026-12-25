import {
  defineOptions,
  listOf,
  text,
  yesNo,
} from '@marketplace/core/configuration/util';

const THING = defineOptions({
  name: text('Something', 'What'),
  text: text('', 'Note'),
  there: yesNo(false, 'There'),
});

export const CHECKLIST = defineOptions({
  title: text('What it takes', 'Heading'),
  things: listOf(THING, 'What is on the list', {
    item: 'Line {number}',
    add: 'Add a line',
    remove: 'Remove this line',
  }),
  canTick: yesNo(false, 'People can tick them off'),
  there: text('Included', 'What a check mark means'),
  missing: text('Missing', 'What a cross means'),
});
