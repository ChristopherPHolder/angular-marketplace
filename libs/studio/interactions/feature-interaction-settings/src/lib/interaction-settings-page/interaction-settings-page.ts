import { Component, inject } from '@angular/core';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { InteractionsStore } from '@marketplace/studio/interactions/data-access';
import { editSections } from '@marketplace/studio/markets/data-access';
import { ChoiceRow, DraftEditor } from '@marketplace/studio/markets/ui';

/** One choice for every moment a market can react to. */
@Component({
  selector: 'studio-interaction-settings-page',
  imports: [ChoiceRow, DraftEditor, PageHeading, PageLayout, Slot],
  templateUrl: './interaction-settings-page.html',
})
export class InteractionSettingsPage {
  protected readonly editing = editSections(
    'studio.interactions.manage',
    'interactions',
  );
  protected readonly store = inject(InteractionsStore);

  constructor() {
    describePage(() => ({
      title: 'Interactions',
      description: 'What happens when somebody clicks, swipes and scrolls.',
      isPrivate: true,
    }));
  }
}
