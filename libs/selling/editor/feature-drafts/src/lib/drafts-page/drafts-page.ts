import { Component, computed, inject } from '@angular/core';
import { keepShowing } from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { AmountPipe, TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { injectRemembered } from '@marketplace/core/storage/util';
import { ListEmpty, ListPages } from '@marketplace/core/tables/ui';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Listing } from '@marketplace/entities/listing/model';
import { EditorStore } from '@marketplace/selling/editor/data-access';
import {
  editorValuesOf,
  isEmptyEditor,
  readEditorValues,
  readinessOf,
} from '@marketplace/selling/editor/util';
import { DraftItem } from '../draft-item/draft-item';

/** What was started, how much is missing, and what is ready to go. */
@Component({
  selector: 'selling-drafts-page',
  imports: [
    Alert,
    AmountPipe,
    Button,
    DraftItem,
    ErrorMessage,
    ListEmpty,
    ListPages,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './drafts-page.html',
  styleUrl: './drafts-page.scss',
})
export class DraftsPage {
  private readonly store = inject(EditorStore);
  private readonly market = inject(MarketStore);

  protected readonly address = injectListAddress({ sort: '-publishedAt' });
  protected readonly list = keepShowing(
    this.store.drafts(() => this.address.request()),
  );
  protected readonly drafts = computed(() => {
    const { catalog } = this.market.configuration();
    return (this.list.hasValue() ? this.list.value().items : []).map(
      (listing) => ({
        listing,
        readiness: readinessOf(editorValuesOf(listing), catalog[listing.type]),
      }),
    );
  });
  protected readonly ready = computed(() =>
    this.drafts().filter(({ readiness }) => readiness.canPublish),
  );
  /** Only this browser knows about it. */
  private readonly unsent = injectRemembered(
    'selling/editor/new',
    readEditorValues,
  );
  protected readonly started = computed(() =>
    isEmptyEditor(this.unsent()) ? undefined : this.unsent(),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );

  constructor() {
    describePage(() => ({ title: 'Drafts', isPrivate: true }));
  }

  protected handIn(listing: Listing): Promise<boolean> {
    return this.work.run(() => this.store.handIn(listing));
  }

  protected handInAll(): Promise<boolean> {
    return this.work.run(() =>
      Promise.all(
        this.ready().map(({ listing }) => this.store.handIn(listing)),
      ),
    );
  }

  protected remove(listing: Listing): Promise<boolean> {
    return this.work.run(() => this.store.remove([listing.id]));
  }
}
