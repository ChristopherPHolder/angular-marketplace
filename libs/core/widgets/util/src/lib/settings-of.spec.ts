import {
  defineOptions,
  listOf,
  oneOf,
  text,
  texts,
  wholeNumber,
  yesNo,
} from '@marketplace/core/configuration/util';
import { settingsOf } from './settings-of';

const LINES = { item: 'Mark {number}', add: 'Add one', remove: 'Remove one' };
const MARK = defineOptions({
  name: text('', 'Name'),
  at: wholeNumber({ standard: 0, min: 0, max: 10 }, 'At'),
  words: texts([], 'Words'),
  isGood: yesNo(true, 'Good'),
});
const LEVEL = defineOptions({
  title: text('Level', 'Heading'),
  look: oneOf({ line: 'A line', dial: 'A dial' }, 'Look'),
  most: wholeNumber({ standard: 5, min: 1, max: 9 }, 'Most'),
  names: texts(['Low', 'High'], 'Names'),
  marks: listOf(MARK, 'Marks', LINES, undefined, [
    { name: 'Mild', at: 2, words: ['Soft', 'Warm'], isGood: true },
  ]),
});

describe(settingsOf, () => {
  it('asks one question for every option', () => {
    const { schema } = settingsOf(LEVEL);

    expect(schema.fields).toMatchObject([
      { name: 'title', label: 'Heading', type: 'text' },
      { name: 'look', type: 'choice', options: [{ label: 'A line' }, {}] },
      { name: 'most', type: 'number', min: 1, max: 9 },
      { name: 'names', type: 'long-text', help: 'One per line' },
      { name: 'marks', type: 'rows', columns: [{}, {}, {}, {}] },
    ]);
  });

  it('gives back the same options when nothing was changed', () => {
    const { toAnswers, toOptions } = settingsOf(LEVEL);
    const answers = toAnswers({});

    expect(answers['marks']).toEqual(['Mild | 2 | Soft; Warm | yes']);
    expect(LEVEL.read(toOptions(answers))).toEqual(LEVEL.standard);
  });

  it('says at once that lists in lists can’t be asked for', () => {
    const nested = defineOptions({ all: listOf(LEVEL, 'All', LINES) });

    expect(() => settingsOf(nested)).toThrow('"Marks" is a list inside a list');
  });
});
