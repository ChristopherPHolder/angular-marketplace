import { Component, DOCUMENT, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Shared } from '@marketplace/interactions/sharing';
import { DetailsStore } from '@marketplace/listing/details/data-access';
import { ShareMenuMenu } from '../share-menu-menu/share-menu-menu';
import { ShareMenuOptions, readShareMenuOptions } from '../share-menu-options';
import { ShareMenuSheet } from '../share-menu-sheet/share-menu-sheet';
import { ShareMenuSkeleton } from '../share-menu-skeleton/share-menu-skeleton';
import { ShareMenuWithACodeToScan } from '../share-menu-with-a-code-to-scan/share-menu-with-a-code-to-scan';

/** Tells somebody else about this listing. */
@Component({
  selector: 'listing-share-menu-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    ShareMenuMenu,
    ShareMenuSheet,
    ShareMenuSkeleton,
    ShareMenuWithACodeToScan,
    TextPipe,
  ],
  template: `@if (!listingId) {
      <ds-empty-state
        [heading]="'Open a listing to see this' | text"
        [level]="3"
      />
    } @else if (listing.hasValue()) {
      @switch (design) {
        @case ('sheet') {
          <listing-share-menu-sheet [shared]="shared()" />
        }
        @case ('with-a-code-to-scan') {
          <listing-share-menu-with-a-code-to-scan [shared]="shared()" />
        }
        @default {
          <listing-share-menu-menu [shared]="shared()" />
        }
      }
    } @else if (listing.error()) {
      <core-error-message
        message="We couldn’t load this listing"
        (retry)="listing.reload()"
      />
    } @else {
      <listing-share-menu-skeleton />
    }`,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
  `,
  host: { '[hidden]': `options.whenEmpty === 'hide' && (!listingId)` },
})
export class ShareMenuWidget {
  private readonly widget = injectWidget<ShareMenuOptions>();
  private readonly store = inject(DetailsStore);
  private readonly document = inject(DOCUMENT);
  private readonly texts = inject(Texts);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly design = this.widget.design ?? 'menu';
  protected readonly options = readShareMenuOptions(this.widget.options);
  protected readonly listing = this.store.one(() => this.listingId);
  protected readonly shared = computed(
    (): Shared => ({
      title: this.listing.value()?.title ?? '',
      text: this.texts.text(this.options.text),
      url: this.document.location.href,
    }),
  );
}
