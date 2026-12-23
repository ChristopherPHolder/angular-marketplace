import {
  BlockKind,
  isEmptyBlock,
  sectionsOf,
} from '@marketplace/core/editor/util';
import { arrangementOf } from './arrangements';
import { PAGE_STARTS, SECTION_STARTS, startPage } from './section-starts';

describe(startPage, () => {
  it.each(PAGE_STARTS.map(({ name }) => name))(
    'has no id twice: %s',
    (name) => {
      const ids = startPage(name).map(({ id }) => id);

      expect(new Set(ids).size).toBe(ids.length);
      expect(ids.length).toBeGreaterThan(1);
    },
  );

  it('only has sections that exist', () => {
    const known = SECTION_STARTS.map(({ name }) => name);

    expect(known).toEqual(
      expect.arrayContaining(PAGE_STARTS.flatMap(({ sections }) => sections)),
    );
    for (const { look } of SECTION_STARTS) {
      const { arrangement = 'stack' } = look;
      expect(arrangementOf(arrangement).name).toBe(arrangement);
    }
  });

  it('leaves every word to whoever writes', () => {
    const silent: readonly BlockKind[] = ['section', 'divider'];
    const written = startPage('offer').filter(
      (block) => !silent.includes(block.kind) && !isEmptyBlock(block),
    );

    expect(written).toEqual([]);
    expect(sectionsOf(startPage('offer'))).toHaveLength(6);
  });
});
