import { Service, computed, inject, resource } from '@angular/core';
import { MarketConfiguration } from '@marketplace/core/configuration/util';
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

/** What is different in one part of the market. */
export interface SectionDifference extends SectionOwner {
  readonly section: SectionName;
  readonly lines: readonly ChangeLine[];
}

/** A part of the market that is about to change. */
export interface SectionChange extends SectionDifference {
  /** Changed in this window only. It has to be saved before it can be published. */
  readonly isUnsaved: boolean;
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

  private readonly labelOf = computed(() => {
    if (!this.blocks.hasValue()) return undefined;
    const { modules, pages, widgets, interactions, topics } =
      this.blocks.value();
    const labels = new Map(
      [...modules, ...pages, ...widgets, ...interactions, ...topics].map(
        ({ name, label }) => [name, label],
      ),
    );
    // Names that are gone have no label any more.
    return (name: string) =>
      labels.get(name) ?? toWords(name.split('/').at(-1) ?? name);
  });

  /** Missing while it loads. */
  readonly changes = computed((): readonly SectionChange[] | undefined => {
    const before = this.draft.published();
    const after = this.draft.configuration();
    const labelOf = this.labelOf();
    if (!before || !after || !labelOf) return undefined;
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

  /** What people would notice between two versions, by the part of the market. */
  difference(
    before: MarketConfiguration,
    after: MarketConfiguration,
  ): readonly SectionDifference[] {
    const labelOf = this.labelOf();
    if (!labelOf) return [];
    const sections = Object.keys(SECTION_OWNERS) as SectionName[];
    return sections
      .filter(
        (section) =>
          JSON.stringify(before[section]) !== JSON.stringify(after[section]),
      )
      .map((section) => ({
        ...SECTION_OWNERS[section],
        section,
        lines: compare(section, before, after, labelOf),
      }))
      .filter(({ lines }) => lines.length);
  }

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
