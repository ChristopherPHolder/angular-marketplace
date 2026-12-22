import { Component, computed, inject } from '@angular/core';
import {
  LayoutSettings,
  PageHeading,
  PageLayout,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { LayoutsStore } from '@marketplace/studio/layouts/data-access';
import { LayoutChoice } from '@marketplace/studio/layouts/ui';
import { editSections } from '@marketplace/studio/markets/data-access';
import { DraftEditor } from '@marketplace/studio/markets/ui';

/** What stays around every page: the menu, the header and the footer. */
@Component({
  selector: 'studio-choose-a-frame-page',
  imports: [
    LayoutChoice,
    LayoutSettings,
    MarketLink,
    PageHeading,
    PageLayout,
    DraftEditor,
    Slot,
    TextPipe,
  ],
  templateUrl: './choose-a-frame-page.html',
  styleUrl: './choose-a-frame-page.scss',
})
export class ChooseAFramePage {
  protected readonly store = inject(LayoutsStore);
  protected readonly editing = editSections(
    'studio.layouts.manage',
    'frame',
    'frameOptions',
  );
  protected readonly frames = computed(() =>
    this.store.frames().map(({ name, label }) => ({ value: name, label })),
  );
  protected readonly options = this.store.options(() => ({
    kind: 'frame',
    name: this.store.frame(),
  }));

  constructor() {
    describePage(() => ({
      title: 'Choose a frame',
      description: 'What stays around every page of the market.',
      isPrivate: true,
    }));
    // The preview starts where visitors do.
    this.store.open(undefined);
  }
}
