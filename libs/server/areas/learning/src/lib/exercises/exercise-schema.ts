import { Schema } from 'effect';
import type { ExerciseDraft } from '@marketplace/learning/exercises/util';
import {
  day,
  numberBetween,
  textUpTo,
  wholeBetween,
} from '@marketplace/server/http';

const described = (description: string, longest = 300, shortest = 1) =>
  textUpTo(longest, shortest).annotate({ description });
const listOf = <Items extends Schema.Constraint>(
  items: Items,
  least: number,
  most: number,
) =>
  Schema.Array(items).check(
    Schema.isMinLength(least),
    Schema.isMaxLength(most),
  );
const isEachOnce = (texts: readonly string[]) =>
  new Set(texts).size === texts.length;

/** Only from here: a picture from elsewhere would tell its host who looks at it. */
const picture = Schema.Struct({
  src: Schema.String.check(
    Schema.isPattern(/^\/(api\/media\/files|media)\/[\w./-]+$/, {
      expected: 'a picture from `add_picture`',
    }),
  ),
  alt: textUpTo(500),
  width: wholeBetween(1, 100_000),
  height: wholeBetween(1, 100_000),
}).annotate({ description: 'The `picture` that `add_picture` answered with' });

const about = {
  question: described(
    'What to do, in simple words for the age of the child. Can hold emoji',
    500,
  ),
  hint: Schema.optionalKey(
    described('Shown after a wrong answer. Helps, without giving it away'),
  ),
  because: Schema.optionalKey(
    described('Shown once it is solved: why it is so', 500),
  ),
  picture: Schema.optionalKey(picture),
};

const pairs = (least: number, most: number) =>
  listOf(
    Schema.Struct({ one: textUpTo(80, 1), other: textUpTo(80, 1) }),
    least,
    most,
  ).check(
    Schema.makeFilter(
      (all) =>
        isEachOnce(all.map(({ one }) => one)) &&
        isEachOnce(all.map(({ other }) => other)),
      { expected: 'pairs in which nothing comes twice' },
    ),
  );

const task = Schema.Union([
  Schema.Struct({
    kind: Schema.Literal('choose'),
    ...about,
    options: listOf(textUpTo(120, 1), 2, 8).check(
      Schema.makeFilter(isEachOnce, { expected: 'options that differ' }),
    ),
    right: listOf(textUpTo(120, 1), 1, 8).annotate({
      description:
        'The options that are right, word for word. With more than one, all of them have to be chosen',
    }),
  })
    .check(
      Schema.makeFilter(
        ({ options, right }) =>
          isEachOnce(right) && right.every((one) => options.includes(one)),
        { expected: '`right` to be some of the `options`, word for word' },
      ),
    )
    .annotate({ description: 'Tap the right answer' }),
  Schema.Struct({
    kind: Schema.Literal('type'),
    ...about,
    answers: listOf(textUpTo(120, 1), 1, 20).annotate({
      description:
        'Every way to write it that counts. Capitals, spaces and the decimal sign don’t matter',
    }),
  }).annotate({ description: 'Type a word or a number' }),
  Schema.Struct({
    kind: Schema.Literal('match'),
    ...about,
    pairs: pairs(2, 8),
  }).annotate({ description: 'Find what belongs together' }),
  Schema.Struct({
    kind: Schema.Literal('memory'),
    ...about,
    pairs: pairs(2, 8),
  }).annotate({
    description:
      'The memory game: two cards for each pair, face down. Short texts or emoji',
  }),
  Schema.Struct({
    kind: Schema.Literal('order'),
    ...about,
    items: listOf(textUpTo(120, 1), 2, 10).annotate({
      description: 'In the right order. They are mixed for the child',
    }),
  }).annotate({ description: 'Put things in the right order' }),
  Schema.Struct({
    kind: Schema.Literal('spell'),
    ...about,
    word: textUpTo(16, 2).check(Schema.isPattern(/^\S+$/)),
  }).annotate({
    description:
      'Put the letters of a word in order. Don’t write the word in the question',
  }),
  Schema.Struct({
    kind: Schema.Literal('sort'),
    ...about,
    groups: listOf(
      Schema.Struct({
        name: textUpTo(60, 1),
        items: listOf(textUpTo(80, 1), 1, 8),
      }),
      2,
      4,
    ).check(
      Schema.makeFilter(
        (groups) => isEachOnce(groups.flatMap(({ items }) => items)),
        { expected: 'things that are in one group only' },
      ),
    ),
  }).annotate({
    description: 'Say for one thing after the other where it belongs',
  }),
  Schema.Struct({ kind: Schema.Literal('do'), ...about }).annotate({
    description:
      'Something away from the screen, such as finding five leaves. The child says when it is done',
  }),
]);

/** What an agent, or anybody else, says about an exercise to have it made. */
export const exerciseDraft = Schema.Struct({
  title: described('What it is about, such as `Leaves of the forest`', 120),
  about: Schema.optionalKey(
    described('One or two sentences for the child before it starts', 500),
  ),
  emoji: Schema.optionalKey(described('One emoji for the cover', 16)),
  picture: Schema.optionalKey(picture),
  language: Schema.optionalKey(
    textUpTo(12, 2).check(Schema.isPattern(/^[a-z]{2,3}(-[A-Za-z0-9]+)*$/)),
  ).annotate({
    description:
      'The language it is written in, such as `de`. The page reads it out in that one',
  }),
  day: day.annotate({ description: 'The day it is for, such as `2027-01-04`' }),
  minutes: Schema.optionalKey(wholeBetween(1, 240)).annotate({
    description: 'About how long it takes',
  }),
  tasks: listOf(task, 1, 30).annotate({
    description:
      'What to do, one after the other. Five to ten of different kinds are good for a day',
  }),
});

/** Stops compiling once the two say something else. */
export const asDraft = (draft: typeof exerciseDraft.Type): ExerciseDraft =>
  draft;

export const playResult = Schema.Struct({
  seconds: numberBetween(0, 86_400),
  tasks: listOf(
    Schema.Struct({
      mistakes: wholeBetween(0, 999),
      isSolved: Schema.Boolean,
    }),
    1,
    30,
  ),
});
