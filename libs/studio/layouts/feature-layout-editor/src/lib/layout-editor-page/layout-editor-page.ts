import {
  Component,
  computed,
  effect,
  inject,
  input,
  viewChild,
} from '@angular/core';
import {
  LayoutSettings,
  PageHeading,
  PageLayout,
  Slot,
} from '@marketplace/core/layout/ui';
import { PageClock } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import {
  arrangementParts,
  layoutHints,
  LayoutsStore,
} from '@marketplace/studio/layouts/data-access';
import { ArrangementEditor } from '@marketplace/studio/layouts/ui';
import { editSections } from '@marketplace/studio/markets/data-access';
import { DraftEditor } from '@marketplace/studio/markets/ui';
import { WidgetLibraryStore } from '@marketplace/studio/widget-library/data-access';
import { ArrangeLike } from '../arrange-like/arrange-like';
import { LayoutHints } from '../layout-hints/layout-hints';

/** Said where it isn't obvious. */
const NOTES = { main: 'What the page is about comes first here, by itself.' };

/** What goes where on one page. The preview beside it follows every change. */
@Component({
  selector: 'studio-layout-editor-page',
  imports: [
    Alert,
    ArrangeLike,
    ArrangementEditor,
    Button,
    DraftEditor,
    LayoutHints,
    LayoutSettings,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './layout-editor-page.html',
  styleUrl: './layout-editor-page.scss',
})
export class LayoutEditorPage {
  protected readonly editing = editSections('studio.layouts.manage', 'pages');
  /** From the address, such as `?pageName=search/results/results`. */
  readonly pageName = input<string>();

  protected readonly store = inject(LayoutsStore);
  private readonly library = inject(WidgetLibraryStore);
  private readonly clock = inject(PageClock);
  protected readonly places = viewChild.required(ArrangementEditor);
  protected readonly parts = arrangementParts();
  protected readonly notes = NOTES;
  protected readonly templateOptions = this.store.options(
    () => this.store.page()?.template,
  );
  protected readonly hints = computed(() =>
    this.library.widgets()
      ? layoutHints(this.store.configuration().slots, {
          places: this.store.places(),
          now: this.clock.now(),
          isKnown: (name) => this.library.find(name) !== undefined,
          isOn: (name) => {
            const widget = this.library.find(name);
            return !widget || this.library.isOn(widget);
          },
        })
      : [],
  );

  constructor() {
    describePage(() => ({
      title: 'Layout editor',
      description:
        'Say what goes where. The page beside it follows every change.',
      isPrivate: true,
    }));

    effect(() => this.store.open(this.pageName()));
  }
}
