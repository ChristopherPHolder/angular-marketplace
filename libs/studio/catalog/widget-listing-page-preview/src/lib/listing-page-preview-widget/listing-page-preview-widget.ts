import { Component, computed, inject } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { EmptyState } from '@marketplace/design-system/empty-state';
import {
  CatalogStore,
  KindAnswers,
} from '@marketplace/studio/catalog/data-access';
import { StudioDraft } from '@marketplace/studio/markets/data-access';
import { LivePreview } from '@marketplace/studio/markets/ui';

/** The page of a real listing of the kind somebody arranges, with every change. */
@Component({
  selector: 'studio-listing-page-preview-widget',
  imports: [EmptyState, LivePreview, TextPipe],
  template: `@if (example(); as listing) {
      <studio-live-preview
        [market]="draft.market()"
        [path]="'listing/details/' + listing.id"
        [changes]="draft.changes()"
      />
    } @else {
      <ds-empty-state
        icon="tag"
        [heading]="'No listing of this kind yet' | text"
        >{{
          'As soon as somebody sells one, you see its page here.' | text
        }}</ds-empty-state
      >
    }`,
  styles: `
    :host {
      display: block;
      block-size: 100%;
    }
  `,
})
export class ListingPagePreviewWidget {
  protected readonly draft = inject(StudioDraft);
  private readonly store = inject(CatalogStore);
  private readonly known = inject(KindAnswers).of(
    () => this.store.kind()?.name,
  );
  protected readonly example = computed(() => this.known()?.example);
}
