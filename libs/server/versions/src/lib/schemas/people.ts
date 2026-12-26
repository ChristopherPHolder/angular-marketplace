import { Schema } from 'effect';
import type {
  AudienceConditions,
  AudienceLine,
} from '@marketplace/core/configuration/util';
import { oneOf, textUpTo, wholeBetween } from '@marketplace/server/http';
import { page } from './layout';
import {
  byName,
  date,
  interactions,
  label,
  list,
  options,
  path,
  texts,
  theme,
} from './parts';

const { Struct, optionalKey } = Schema;

const line: Schema.Codec<AudienceLine> = Struct({
  field: textUpTo(60),
  comparison: textUpTo(40),
  value: optionalKey(Schema.Union([textUpTo(200), Schema.Finite])),
});
/** Lines, and groups of lines inside: only so deep that people still get them. */
const conditions = (depth: number): Schema.Codec<AudienceConditions> =>
  Struct({
    match: oneOf(['all', 'any']),
    rules: list(
      depth > 1 ? Schema.Union([line, conditions(depth - 1)]) : line,
      20,
    ),
  });

/** People who have something in common. */
export const audience = Struct({
  name: path,
  label: label(80),
  when: conditions(3),
});

/** Versions of a market at the same time. */
export const test = Struct({
  name: path,
  label: label(80),
  question: optionalKey(textUpTo(400)),
  goal: textUpTo(80),
  state: oneOf(['draft', 'running', 'over']),
  share: wholeBetween(1, 100),
  versions: list(
    Struct({
      name: path,
      label: label(80),
      changes: Struct({
        theme: optionalKey(theme),
        texts: optionalKey(texts(100)),
        pages: optionalKey(byName(page, 20)),
        interactions: optionalKey(interactions),
        frame: optionalKey(path),
        frameOptions: optionalKey(options),
      }),
    }),
    6,
  ),
  from: optionalKey(date),
  until: optionalKey(date),
});
