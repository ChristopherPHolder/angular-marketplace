import { Service, computed, inject, signal } from '@angular/core';
import {
  BlockContents,
  ContentBlock,
  EditHistory,
  PageSection,
  blocksOf,
  sectionsOf,
} from '@marketplace/core/editor/util';
import { ArticleWriting } from '@marketplace/content/articles/data-access';
import {
  SectionEdit,
  SectionStart,
  addSection,
  changeSection,
  copySection,
  moveBlockTo,
  removeSection,
  sortSections,
} from '@marketplace/content/page-builder/util';

/**
 * The sections of the page somebody builds, and the one they work on. What is
 * saved and published is up to `ArticleWriting`: a page is an article as well.
 */
@Service({ autoProvided: false })
export class PageBuilding {
  private readonly writing = inject(ArticleWriting);
  private readonly history = new EditHistory<readonly ContentBlock[]>();
  private readonly steps = signal(this.history.steps);

  readonly sections = computed(() =>
    this.writing.isOpen() ? sectionsOf(this.writing.words().body) : [],
  );
  private readonly chosen = signal<string | undefined>(undefined);
  /** The id of the section somebody works on. */
  readonly current = computed(() => {
    const ids = this.sections().map(({ look }) => look.id);
    const chosen = this.chosen();
    return chosen && ids.includes(chosen) ? chosen : ids[0];
  });
  readonly section = computed(() =>
    this.sections().find(({ look }) => look.id === this.current()),
  );
  /** Ids in the rest of the page, which a new block here can't have. */
  readonly taken = computed(() =>
    blocksOf(this.sections().filter((one) => one !== this.section()))
      .concat(this.section()?.look ?? [])
      .map(({ id }) => id),
  );
  readonly canUndo = computed(() => this.steps().undo > 0);
  readonly canRedo = computed(() => this.steps().redo > 0);

  choose(id: string): void {
    this.chosen.set(id);
  }

  /** The section that a block is in. */
  chooseBlock(id: string): void {
    const section = this.sections().find(
      ({ look, blocks }) =>
        look.id === id || blocks.some((block) => block.id === id),
    );
    if (section) this.choose(section.look.id);
  }

  add(start: Pick<SectionStart, 'look' | 'kinds'>): void {
    this.edit(addSection(this.sections(), start, this.current()));
  }

  copy(id: string): void {
    this.edit(copySection(this.sections(), id));
  }

  remove(id: string): void {
    this.edit(removeSection(this.sections(), id));
  }

  sort(ids: readonly string[]): void {
    this.edit({ sections: sortSections(this.sections(), ids) });
  }

  moveBlock(block: string, section: string): void {
    this.edit({ sections: moveBlockTo(this.sections(), block, section) });
  }

  /** How the section looks that somebody works on. */
  dress(look: Partial<BlockContents['section']>): void {
    this.change((section) => ({
      ...section,
      look: { ...section.look, ...look },
    }));
  }

  fill(blocks: readonly ContentBlock[]): void {
    this.change((section) => ({ ...section, blocks }), Date.now());
  }

  undo(): void {
    this.travel(this.history.undo(this.writing.words().body));
  }

  redo(): void {
    this.travel(this.history.redo(this.writing.words().body));
  }

  private change(
    change: (section: PageSection) => PageSection,
    typedAt?: number,
  ): void {
    const id = this.current();
    if (!id) return;
    this.edit(
      { sections: changeSection(this.sections(), id, change) },
      typedAt,
    );
  }

  /** @param typedAt joins the letters of one word to one step */
  private edit({ sections, current }: SectionEdit, typedAt?: number): void {
    this.history.remember(this.writing.words().body, typedAt);
    this.steps.set(this.history.steps);
    this.writing.write({ body: blocksOf(sections) });
    if (current) this.choose(current);
  }

  private travel(body: readonly ContentBlock[] | undefined): void {
    this.steps.set(this.history.steps);
    if (body) this.writing.write({ body });
  }
}
