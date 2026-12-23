import { PageSection, blocksOf } from '@marketplace/core/editor/util';
import {
  addSection,
  copySection,
  moveBlockTo,
  removeSection,
  sortSections,
} from './edit-sections';
import { startSection } from './section-starts';

const FIRST = startSection({ look: { name: 'First' }, kinds: ['heading'] }, 1);
const SECOND = startSection({ look: { name: 'Second' }, kinds: ['text'] }, 3);
const PAGE = [FIRST, SECOND];

const names = (sections: readonly PageSection[]) =>
  sections.map(({ look }) => look.name);
const ids = (sections: readonly PageSection[]) =>
  blocksOf(sections).map(({ id }) => id);

describe('editing sections', () => {
  it('adds one below another, with ids of its own', () => {
    const start = { look: { name: 'New' }, kinds: ['quote'] } as const;

    const { sections, current } = addSection(PAGE, start, 'b1');

    expect(names(sections)).toEqual(['First', 'New', 'Second']);
    expect(ids(sections)).toEqual(['b1', 'b2', 'b5', 'b6', 'b3', 'b4']);
    expect(current).toBe('b5');
  });

  it('copies one with everything in it', () => {
    const { sections, current } = copySection(PAGE, 'b1');

    expect(names(sections)).toEqual(['First', 'First', 'Second']);
    expect(new Set(ids(sections)).size).toBe(6);
    expect(current).toBe('b5');
  });

  it('goes on with the next one after removing one', () => {
    expect(removeSection(PAGE, 'b1')).toMatchObject({ current: 'b3' });
    expect(removeSection(PAGE, 'b3')).toMatchObject({ current: 'b1' });
    expect(removeSection([FIRST], 'b1')).toEqual({
      sections: [],
      current: undefined,
    });
  });

  it('puts them in another order', () => {
    expect(names(sortSections(PAGE, ['b3', 'b1']))).toEqual([
      'Second',
      'First',
    ]);
  });

  it('moves a block to another section', () => {
    const moved = moveBlockTo(PAGE, 'b2', 'b3');

    expect(moved.map(({ blocks }) => blocks.map(({ id }) => id))).toEqual([
      [],
      ['b4', 'b2'],
    ]);
  });
});
