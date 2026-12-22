import { Component, computed, effect, inject, input } from '@angular/core';
import { Slots } from '@marketplace/core/configuration/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { labelOf, SLOT_NAMES } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { FormField } from '@marketplace/design-system/form-field';
import { Select } from '@marketplace/design-system/select';
import { CatalogStore } from '@marketplace/studio/catalog/data-access';
import {
  arrangementParts,
  LayoutsStore,
} from '@marketplace/studio/layouts/data-access';
import { ArrangementEditor } from '@marketplace/studio/layouts/ui';
import { editSections } from '@marketplace/studio/markets/data-access';
import { DraftEditor } from '@marketplace/studio/markets/ui';

/** What the page of a listing shows only for one kind, such as a size guide for shoes. */
@Component({
  selector: 'studio-listing-page-page',
  imports: [
    ArrangementEditor,
    DraftEditor,
    EmptyState,
    FormField,
    MarketLink,
    PageHeading,
    PageLayout,
    Select,
    Slot,
    TextPipe,
  ],
  templateUrl: './listing-page-page.html',
  styleUrl: './listing-page-page.scss',
})
export class ListingPagePage {
  protected readonly editing = editSections('studio.catalog.manage', 'catalog');
  /** From the address, such as `?kindName=shoe`. */
  readonly kindName = input<string>();

  protected readonly store = inject(CatalogStore);
  protected readonly layouts = inject(LayoutsStore);
  private readonly texts = inject(Texts);
  protected readonly kind = this.store.kind;
  /** What a template has no place for joins the middle, so all of them can be used. */
  protected readonly places = SLOT_NAMES.details;
  protected readonly parts = arrangementParts();
  protected readonly everyListing = computed(() =>
    this.layouts
      .pages()
      .find(
        ({ block }) =>
          block.about === 'listings' && block.module === 'listing/details',
      ),
  );
  /** What stands there already, for every kind. */
  protected readonly notes = computed((): Readonly<Record<string, string>> => {
    const slots = this.everyListing()?.configuration?.slots ?? {};
    return Object.fromEntries(
      Object.entries(slots).map(([place, groups]) => {
        const names = groups.flatMap(({ widgets }) =>
          widgets.map((placement) => this.texts.text(labelOf(placement))),
        );
        return [
          place,
          names.length
            ? this.texts.text('Every listing shows here: {widgets}', {
                widgets: names.join(', '),
              })
            : '',
        ];
      }),
    );
  });

  constructor() {
    describePage(() => ({
      title: 'What a page adds for a kind',
      description:
        'Only listings of this kind show it, among what every listing shows.',
      isPrivate: true,
    }));

    effect(() => this.store.open(this.kindName()));
  }

  protected arrange(kind: string, slots: Slots): void {
    const filled = Object.entries(slots).filter(([, groups]) => groups.length);
    this.store.change(kind, {
      slots: filled.length ? Object.fromEntries(filled) : undefined,
    });
  }
}
