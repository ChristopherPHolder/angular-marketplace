import { SLOT_NAMES } from '@marketplace/core/layout/util';
import {
  mountTemplate,
  readPage,
  readPlaced,
} from '@marketplace/core/layout/testing';
import { layouts } from '@marketplace/layouts/registration';

/** One test for all of them. Each layout only tests what is special about it. */
describe('every layout with slots', () => {
  const templates = layouts.flatMap(({ kind, name, load }) =>
    kind === 'arrangement' ? [] : [{ kind, name, load }],
  );

  it.each(templates)(
    'has a place for everything in $kind/$name, and shows it once',
    async ({ kind, load }) => {
      mountTemplate(await load(), kind);

      await expect
        .poll(() => readPlaced().toSorted())
        .toEqual(SLOT_NAMES[kind].toSorted());
    },
  );

  it.each(templates)(
    'leaves nothing behind in $kind/$name for slots nobody filled',
    async ({ kind, load }) => {
      mountTemplate(await load(), kind, { filled: ['main'] });

      await expect.poll(readPage).toBe('the main');
    },
  );
});
