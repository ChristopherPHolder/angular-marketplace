import {
  ListField,
  OptionsDeclaration,
  listOf,
  oneOf,
  text,
} from '@marketplace/core/configuration/util';

/** What every widget here can be given: a heading that suits the market. */
export const heading = (standard: string) => text(standard, 'Heading');

/** Whether a widget gives its place back when a listing says nothing. */
export const whenEmpty = () =>
  oneOf(
    { hide: 'Leave it out', say: 'Say so' },
    'When there is nothing to show',
  );
export type WhenEmpty = 'hide' | 'say';

/** Several lines of the same, which the studio asks for in a table. */
export const lines = <T extends object>(
  line: OptionsDeclaration<T>,
  label: string,
  standard: readonly T[] = [],
): ListField<T> =>
  listOf(
    line,
    label,
    { item: 'Line {number}', add: 'Add a line', remove: 'Remove the last one' },
    undefined,
    standard,
  );
