import {
  anyNumber,
  defineOptions,
  oneOf,
  text,
  yesNo,
} from '@marketplace/core/configuration/util';
import { settingsOf } from '@marketplace/core/widgets/util';
import { heading, whenEmpty } from '@marketplace/product/basics/util';

export const SPACE_CHECK = defineOptions({
  title: heading('Will it fit?'),
  field: text('dimensions', 'Field with all three, if there is one'),
  width: text('width', 'Field with the width'),
  height: text('height', 'Field with the height'),
  depth: text('depth', 'Field with the depth'),
  place: text('Your space', 'What people measure, such as a door or a boot'),
  goes: oneOf(
    {
      into: 'It has to stand in there',
      through: 'It has to get through there',
    },
    'How it goes',
  ),
  turns: yesNo(false, 'It may lie on its side or its back'),
  gap: anyNumber(
    { standard: 0, min: 0, max: 100 },
    'Free space it needs on every side, in cm',
  ),
  whenEmpty: whenEmpty(),
});

export const spaceCheckSettings = settingsOf(SPACE_CHECK);
