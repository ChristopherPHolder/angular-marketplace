import { AttributeDefinition } from '@marketplace/core/configuration/util';
import { freeSlug } from '@marketplace/toolkit/text';

export type Question = Pick<AttributeDefinition, 'label' | 'type'>;

/** Something others ask already. */
export interface KnownQuestion {
  readonly attribute: AttributeDefinition;
  /** Who asks it, such as “Road bike”. */
  readonly askedBy: readonly string[];
}

type Questions = readonly AttributeDefinition[];

/** Its name stays free of what is asked already. */
export function ask(before: Questions, question: Question): Questions {
  const taken = before.map(({ name }) => name);
  const name = freeSlug(question.label, taken);
  return [...before, { name, label: question.label, type: question.type }];
}

/** In the same way, so the answers mean the same. */
export const take = (before: Questions, one: AttributeDefinition): Questions =>
  before.some(({ name }) => name === one.name) ? before : [...before, one];

export const change = (before: Questions, one: AttributeDefinition) =>
  before.map((other) => (other.name === one.name ? one : other));

export const drop = (before: Questions, question: string): Questions =>
  before.filter(({ name }) => name !== question);
