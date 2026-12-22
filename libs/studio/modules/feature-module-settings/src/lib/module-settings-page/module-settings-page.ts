import { Component, computed, inject, input } from '@angular/core';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { editSections } from '@marketplace/studio/markets/data-access';
import { DraftEditor } from '@marketplace/studio/markets/ui';
import { ModulesStore } from '@marketplace/studio/modules/data-access';
import { ModuleRow } from '@marketplace/studio/modules/ui';

/** One part of the business: its pages, its widgets, and what hangs on it. */
@Component({
  selector: 'studio-module-settings-page',
  imports: [
    DraftEditor,
    EmptyState,
    MarketLink,
    ModuleRow,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './module-settings-page.html',
  styleUrl: './module-settings-page.scss',
})
export class ModuleSettingsPage {
  protected readonly editing = editSections('studio.modules.manage', 'modules');
  /** From the address, such as `?module=purchase/bag`. */
  readonly module = input<string>();

  protected readonly store = inject(ModulesStore);
  protected readonly found = computed(() => this.store.find(this.module()));
  protected readonly neededBy = computed(
    () => this.found()?.neededBy.map(({ label }) => label) ?? [],
  );
  protected readonly needs = computed(() =>
    (this.found()?.block.uses ?? []).flatMap(
      (name) => this.store.find(name) ?? [],
    ),
  );
  protected readonly parts = computed(() =>
    this.store.partsOf(this.module() ?? ''),
  );

  constructor() {
    describePage(() => ({
      title: 'Module settings',
      description: 'What it brings, and what it needs.',
      isPrivate: true,
    }));
  }
}
