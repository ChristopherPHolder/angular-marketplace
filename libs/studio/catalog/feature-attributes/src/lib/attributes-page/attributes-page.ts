import { Component, computed, inject, signal } from '@angular/core';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Checkbox } from '@marketplace/design-system/checkbox';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { SearchField } from '@marketplace/design-system/search-field';
import { CatalogStore } from '@marketplace/studio/catalog/data-access';
import { AttributeTraits } from '@marketplace/studio/catalog/ui';
import { editSections } from '@marketplace/studio/markets/data-access';
import { DraftEditor } from '@marketplace/studio/markets/ui';
import { matchesSearch } from '@marketplace/toolkit/text';
import { AttributeComparison } from '../attribute-comparison/attribute-comparison';

/** Every question, who asks it, and where the kinds disagree. */
@Component({
  selector: 'studio-attributes-page',
  imports: [
    AttributeComparison,
    AttributeTraits,
    Checkbox,
    DraftEditor,
    EmptyState,
    MarketLink,
    PageHeading,
    PageLayout,
    SearchField,
    Slot,
    TextPipe,
  ],
  templateUrl: './attributes-page.html',
  styleUrl: './attributes-page.scss',
})
export class AttributesPage {
  protected readonly editing = editSections('studio.catalog.manage', 'catalog');
  protected readonly store = inject(CatalogStore);
  private readonly texts = inject(Texts);
  protected readonly wanted = signal('');
  protected readonly onlyConflicts = signal(false);
  protected readonly conflicts = computed(
    () =>
      this.store.uses().filter(({ differences }) => differences.length).length,
  );
  protected readonly found = computed(() =>
    this.store.uses().filter(({ label, differences }) => {
      if (this.onlyConflicts() && this.conflicts() && !differences.length)
        return false;
      return matchesSearch(this.texts.text(label), this.wanted());
    }),
  );

  constructor() {
    describePage(() => ({
      title: 'Questions of all kinds',
      description:
        'Everything any kind of listing asks. A filter works across kinds only when all of them ask in the same way.',
      isPrivate: true,
    }));
  }
}
