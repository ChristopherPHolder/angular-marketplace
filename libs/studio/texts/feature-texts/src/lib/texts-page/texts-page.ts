import {
  Component,
  computed,
  inject,
  linkedSignal,
  signal,
} from '@angular/core';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { SearchField } from '@marketplace/design-system/search-field';
import { editSections } from '@marketplace/studio/markets/data-access';
import { DraftEditor } from '@marketplace/studio/markets/ui';
import { TextsStore } from '@marketplace/studio/texts/data-access';
import { TextRow } from '@marketplace/studio/texts/ui';

const PAGE = 30;

/** Every text of the app, and what this market says instead. */
@Component({
  selector: 'studio-texts-page',
  imports: [
    Button,
    DraftEditor,
    MarketLink,
    PageHeading,
    PageLayout,
    SearchField,
    Slot,
    TextPipe,
    TextRow,
  ],
  templateUrl: './texts-page.html',
  styleUrl: './texts-page.scss',
})
export class TextsPage {
  protected readonly editing = editSections('studio.texts.manage', 'texts');
  protected readonly store = inject(TextsStore);
  protected readonly PAGE = PAGE;
  protected readonly wanted = signal('');
  protected readonly onlyOwn = signal(false);
  /** Starts again with every search. */
  protected readonly shown = linkedSignal({
    source: () => [this.wanted(), this.onlyOwn()],
    computation: () => PAGE,
  });
  protected readonly found = computed(() => {
    const wanted = this.wanted().trim().toLowerCase();
    return this.store
      .texts()
      .filter(({ own }) => own || !this.onlyOwn())
      .filter((text) =>
        [text.english, text.standard, text.own].some((one) =>
          one.toLowerCase().includes(wanted),
        ),
      );
  });

  constructor() {
    describePage(() => ({
      title: 'Texts',
      description:
        'Say it in your own words. Whatever you leave alone keeps the words of the app.',
      isPrivate: true,
    }));
  }
}
