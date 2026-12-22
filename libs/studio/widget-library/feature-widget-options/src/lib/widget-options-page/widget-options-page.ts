import { Component, computed, inject, input } from '@angular/core';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { toWords } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Card } from '@marketplace/design-system/card';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { editSections } from '@marketplace/studio/markets/data-access';
import { DraftEditor } from '@marketplace/studio/markets/ui';
import { WidgetLibraryStore } from '@marketplace/studio/widget-library/data-access';
import { PlacementForm } from '@marketplace/studio/widget-library/ui';

/** One widget: every place where it stands, and what is chosen there. */
@Component({
  selector: 'studio-widget-options-page',
  imports: [
    Alert,
    Card,
    DraftEditor,
    EmptyState,
    MarketLink,
    PageHeading,
    PageLayout,
    PlacementForm,
    Slot,
    TextPipe,
  ],
  templateUrl: './widget-options-page.html',
  styleUrl: './widget-options-page.scss',
})
export class WidgetOptionsPage {
  /** From the address, such as `?widget=listing/details/gallery`. */
  readonly widget = input<string>();

  protected readonly store = inject(WidgetLibraryStore);
  protected readonly editing = editSections(
    'studio.widget-library.manage',
    'pages',
  );
  protected readonly block = computed(() =>
    this.store.find(this.widget() ?? ''),
  );
  protected readonly uses = computed(() =>
    (this.store.uses().get(this.widget() ?? '') ?? []).map((use) => ({
      use,
      key: [use.page, use.slot, use.section, use.index].join(' '),
      page: use.page,
      pageLabel: toWords(use.page.slice(use.page.lastIndexOf('/') + 1)),
      placeLabel: toWords(use.slot),
    })),
  );
  protected readonly settings = this.store.settings(this.widget);

  constructor() {
    describePage(() => ({
      title: this.block()?.label ?? 'Widget options',
      description: 'What this widget shows, and how.',
      isPrivate: true,
    }));
  }
}
