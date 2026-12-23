import {
  AttributeDefinition,
  OwnedKind,
} from '@marketplace/core/configuration/util';
import { AttributeDifference, Kind, differencesOf } from './kinds';

/** Something people own, such as a bike, and what they can say about theirs. */
export interface Thing extends OwnedKind {
  /** What the things of people call it. It never changes, or they would lose it. */
  readonly name: string;
}

/** What a kind of listing and a thing both say, so one can be held against the other. */
export interface Comparison {
  readonly kind: Kind;
  readonly questions: readonly {
    readonly attribute: AttributeDefinition;
    /** Asked in another way there, their answers never match. */
    readonly differences: readonly AttributeDifference[];
  }[];
}

/** What answers depend on. A heading or a place on a card changes none of them. */
const MATTERS: readonly AttributeDifference[] = ['type', 'unit', 'options'];

/** Those that are still there. Without a choice it goes with every kind. */
export const kindsFor = (
  { goesWith }: OwnedKind,
  kinds: readonly Kind[],
): readonly Kind[] =>
  goesWith ? kinds.filter(({ name }) => goesWith.includes(name)) : kinds;

/** Questions with the same name are the same question. */
export function comparisonOf(
  { attributes }: OwnedKind,
  kind: Kind,
): Comparison {
  return {
    kind,
    questions: attributes.flatMap((attribute) => {
      const other = kind.attributes.find(({ name }) => name === attribute.name);
      if (!other) return [];
      const differences = differencesOf([attribute, other]);
      return [
        {
          attribute,
          differences: differences.filter((one) => MATTERS.includes(one)),
        },
      ];
    }),
  };
}
