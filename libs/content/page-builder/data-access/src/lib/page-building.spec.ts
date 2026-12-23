import { TestBed } from '@angular/core/testing';
import { BlockKind, emptyBlock } from '@marketplace/core/editor/util';
import { ArticleWriting } from '@marketplace/content/articles/data-access';
import {
  article,
  provideArticleFakes,
} from '@marketplace/content/articles/testing';
import { startPage } from '@marketplace/content/page-builder/util';
import { PageBuilding } from './page-building';

describe(PageBuilding, () => {
  it('opens with the first section', () => {
    const { building } = open();

    expect(building.sections()).toHaveLength(3);
    expect(building.section()?.blocks[0].kind).toBe('heading');
  });

  it('adds a section below the one somebody works on, and goes there', () => {
    const { building, kinds } = open();

    building.add({ look: { ground: 'soft' }, kinds: ['quote'] });

    expect(building.section()).toMatchObject({
      look: { ground: 'soft' },
      blocks: [{ kind: 'quote' }],
    });
    expect(kinds().slice(0, 5)).toEqual([
      'section',
      'heading',
      'text',
      'section',
      'quote',
    ]);
  });

  it('brings back what somebody removed', () => {
    const { building } = open();
    const [first] = building.sections();

    building.remove(first.look.id);
    expect(building.sections()).toHaveLength(2);
    building.undo();

    expect(building.sections()).toHaveLength(3);
    expect(building.canUndo()).toBe(false);
    building.redo();
    expect(building.sections()).toHaveLength(2);
  });

  it('only changes the section somebody works on', () => {
    const { building } = open();
    const [, second] = building.sections();

    building.choose(second.look.id);
    building.dress({ arrangement: 'tabs' });
    building.fill([emptyBlock('quote', 'b90')]);

    expect(
      building
        .sections()
        .map(({ look, blocks }) => [look.arrangement, blocks.length]),
    ).toEqual([
      ['stack', 2],
      ['tabs', 1],
      ['stack', 2],
    ]);
  });

  it('finds the section a block is in', () => {
    const { building } = open();
    const last = building.sections()[2];

    building.chooseBlock(last.blocks[1].id);

    expect(building.current()).toBe(last.look.id);
  });

  it('knows which ids are taken elsewhere', () => {
    const { building } = open();

    expect(building.taken()).toContain(building.current());
    expect(building.taken()).not.toContain(building.section()?.blocks[0].id);
  });

  function open() {
    const page = article({ kind: 'page', body: startPage('answers') });
    TestBed.configureTestingModule({
      providers: [
        provideArticleFakes({ articles: [page] }),
        ArticleWriting,
        PageBuilding,
      ],
    });
    const writing = TestBed.inject(ArticleWriting);
    writing.open(page);
    return {
      building: TestBed.inject(PageBuilding),
      kinds: (): readonly BlockKind[] =>
        writing.words().body.map(({ kind }) => kind),
    };
  }
});
