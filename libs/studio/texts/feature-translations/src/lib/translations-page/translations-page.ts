import {
  Component,
  computed,
  inject,
  linkedSignal,
  signal,
  untracked,
} from '@angular/core';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Meter } from '@marketplace/design-system/meter';
import {
  SegmentedControl,
  SegmentedOption,
} from '@marketplace/design-system/segmented-control';
import { editSections } from '@marketplace/studio/markets/data-access';
import { DraftEditor } from '@marketplace/studio/markets/ui';
import { TextsStore } from '@marketplace/studio/texts/data-access';
import { TextRow } from '@marketplace/studio/texts/ui';

/** What the market wrote itself, in every other language. */
@Component({
  selector: 'studio-translations-page',
  imports: [
    DraftEditor,
    MarketLink,
    Meter,
    PageHeading,
    PageLayout,
    SegmentedControl,
    SegmentedOption,
    Slot,
    TextPipe,
    TextRow,
  ],
  templateUrl: './translations-page.html',
  styleUrl: './translations-page.scss',
})
export class TranslationsPage {
  protected readonly editing = editSections(
    'studio.texts.manage',
    'translations',
  );
  protected readonly store = inject(TextsStore);
  protected readonly chosen = signal('');
  protected readonly language = computed(() => {
    const languages = this.store.languages();
    return languages.find(({ code }) => code === this.chosen()) ?? languages[0];
  });
  /** What was missing when somebody came here comes first, and stays there while they write. */
  private readonly missingAtFirst = linkedSignal<
    string | undefined,
    readonly string[]
  >({
    source: () => this.language()?.code,
    computation: () => untracked(() => this.language()?.missing ?? []),
  });
  protected readonly rows = computed(() => {
    const texts = this.language()?.texts ?? [];
    const missing = this.missingAtFirst();
    return [
      ...texts.filter(({ original }) => missing.includes(original)),
      ...texts.filter(({ original }) => !missing.includes(original)),
    ];
  });

  constructor() {
    describePage(() => ({
      title: 'Translations',
      description:
        'The app speaks these languages by itself. What you wrote yourself, somebody has to translate.',
      isPrivate: true,
    }));
  }
}
