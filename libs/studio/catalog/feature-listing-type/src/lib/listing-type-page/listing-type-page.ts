import { Component, computed, effect, inject, input } from '@angular/core';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { FormField } from '@marketplace/design-system/form-field';
import { Input } from '@marketplace/design-system/input';
import {
  CatalogStore,
  KindAnswers,
  toKnown,
} from '@marketplace/studio/catalog/data-access';
import { QuestionEditor } from '@marketplace/studio/catalog/ui';
import { editSections } from '@marketplace/studio/markets/data-access';
import { DraftEditor } from '@marketplace/studio/markets/ui';

/** One kind of listing, and everything that is asked about it. */
@Component({
  selector: 'studio-listing-type-page',
  imports: [
    DraftEditor,
    EmptyState,
    FormField,
    Input,
    MarketLink,
    PageHeading,
    PageLayout,
    QuestionEditor,
    Slot,
    TextPipe,
  ],
  templateUrl: './listing-type-page.html',
  styleUrl: './listing-type-page.scss',
})
export class ListingTypePage {
  protected readonly editing = editSections('studio.catalog.manage', 'catalog');
  /** From the address, such as `?kindName=shoe`. */
  readonly kindName = input<string>();

  protected readonly store = inject(CatalogStore);
  protected readonly kind = this.store.kind;
  protected readonly answers = inject(KindAnswers).of(() => this.kind()?.name);
  /** What other kinds ask, and people about what they own. */
  protected readonly known = computed(() => toKnown(this.store.uses()));

  constructor() {
    describePage(() => ({
      title: 'Kind of listing',
      description:
        'What sellers are asked, in this order. Drag what matters most to the top: cards show the first three.',
      isPrivate: true,
    }));

    effect(() => this.store.open(this.kindName()));
  }

  protected rename(label: string): void {
    const kind = this.kind();
    if (kind && label.trim())
      this.store.change(kind.name, { label: label.trim() });
  }
}
