import { Component, computed, inject, signal } from '@angular/core';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Navigation } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import {
  CatalogStore,
  KindAnswers,
} from '@marketplace/studio/catalog/data-access';
import { NewKind } from '@marketplace/studio/catalog/ui';
import { editSections } from '@marketplace/studio/markets/data-access';
import { DraftEditor } from '@marketplace/studio/markets/ui';
import { KindRow } from '../kind-row/kind-row';

/** Everything a market sells, and the way to one more. */
@Component({
  selector: 'studio-listing-types-page',
  imports: [
    Button,
    DraftEditor,
    EmptyState,
    KindRow,
    NewKind,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './listing-types-page.html',
  styleUrl: './listing-types-page.scss',
})
export class ListingTypesPage {
  protected readonly editing = editSections('studio.catalog.manage', 'catalog');
  protected readonly store = inject(CatalogStore);
  private readonly navigation = inject(Navigation);
  protected readonly counts = inject(KindAnswers).counts(() =>
    this.store.kinds().map(({ name }) => name),
  );
  protected readonly models = computed(() =>
    this.store.kinds().map(({ name, label }) => ({ value: name, label })),
  );
  protected readonly isAdding = signal(false);
  protected readonly like = signal<string | undefined>(undefined);

  constructor() {
    describePage(() => ({
      title: 'Kinds of listings',
      description:
        'What can be sold here. Every kind asks its own questions, and nobody has to write a line of code for a new one.',
      isPrivate: true,
    }));
  }

  protected start(like?: string): void {
    this.like.set(like);
    this.isAdding.set(true);
  }

  /** Straight to its questions, because that is what comes next. */
  protected add({
    label,
    like,
  }: {
    readonly label: string;
    readonly like?: string;
  }): void {
    const kind = this.store.add(label, like);
    void this.navigation.open(`studio/catalog/listing-type?kindName=${kind}`);
  }
}
