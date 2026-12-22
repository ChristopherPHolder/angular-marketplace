import { Service, computed, inject, resource } from '@angular/core';
import { toWords } from '@marketplace/core/layout/util';
import {
  BuildingBlocks,
  DraftProblem,
  SectionName,
  StudioDraft,
} from '@marketplace/studio/markets/data-access';
import { ChangeLine } from './change-line';
import { compare } from './compare';
import { SECTION_OWNERS, SectionOwner } from './section-owners';

/** A part of the market that is about to change. */
export interface SectionChange extends SectionOwner {
  readonly section: SectionName;
  /** Changed in this window only. It has to be saved before it can be published. */
  readonly isUnsaved: boolean;
  readonly lines: readonly ChangeLine[];
  /** Why it can't be published yet. */
  readonly problems: readonly string[];
}

/** Everything between what people see now and what the draft makes of it. */
@Service()
export class PublishingStore {
  private readonly draft = inject(StudioDraft);
  private readonly buildingBlocks = inject(BuildingBlocks);
  private readonly blocks = resource({
    loader: () => this.buildingBlocks.all(),
  });

  private readonly labels = computed(() => {
    if (!this.blocks.hasValue()) return undefined;
    const { modules, pages, widgets, interactions, topics } =
      this.blocks.value();
    return new Map(
      [...modules, ...pages, ...widgets, ...interactions, ...topics].map(
        ({ name, label }) => [name, label],
      ),
    );
  });

  /** Missing while it loads. */
  readonly changes = computed((): readonly SectionChange[] | undefined => {
    const before = this.draft.published();
    const after = this.draft.configuration();
    const labels = this.labels();
    if (!before || !after || !labels) return undefined;
    // Names that are gone have no label any more.
    const labelOf = (name: string) =>
      labels.get(name) ?? toWords(name.split('/').at(-1) ?? name);
    const sections = Object.keys(this.draft.changes()) as SectionName[];
    return sections.map((section) => ({
      ...SECTION_OWNERS[section],
      section,
      isUnsaved: this.draft.isEdited(section),
      lines: compare(section, before, after, labelOf),
      problems: this.problemsOf(section, this.draft.problems()),
    }));
  });
  readonly error = computed(() => this.draft.error() ?? this.blocks.error());

  /** Back to what people see now, whether it was saved or not. */
  async discard(section: SectionName): Promise<void> {
    if (this.draft.waiting().includes(section)) {
      await this.draft.discard(section);
    } else {
      this.draft.undo(section);
    }
  }

  reload(): void {
    this.draft.reload();
    this.blocks.reload();
  }

  private problemsOf(
    section: SectionName,
    problems: readonly DraftProblem[],
  ): readonly string[] {
    return problems
      .filter((problem) => problem.section === section)
      .map(({ text }) => text);
  }
}
