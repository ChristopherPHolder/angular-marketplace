import { Component, computed, inject } from '@angular/core';
import { Actions } from '@marketplace/core/actions/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Session } from '@marketplace/core/session/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { SellersStore } from '@marketplace/listing/sellers/data-access';
import { SellerCardBar } from '../seller-card-bar/seller-card-bar';
import { SellerCardBanner } from '../seller-card-banner/seller-card-banner';
import { SellerCardCentred } from '../seller-card-centred/seller-card-centred';
import { SellerCardContactBox } from '../seller-card-contact-box/seller-card-contact-box';
import { SellerCardDetailed } from '../seller-card-detailed/seller-card-detailed';
import { SellerCardForm } from '../seller-card-form/seller-card-form';
import {
  SellerCardOptions,
  readSellerCardOptions,
} from '../seller-card-options';

/** Who sells it, what others think of them, and the ways to reach them. */
@Component({
  selector: 'listing-seller-card-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    SellerCardBanner,
    SellerCardBar,
    SellerCardCentred,
    SellerCardContactBox,
    SellerCardDetailed,
    SellerCardForm,
    TextPipe,
  ],
  template: `@if (!subject) {
      <ds-empty-state
        [heading]="'Open a listing to see who sells it' | text"
        [level]="3"
      />
    } @else if (seller.hasValue()) {
      @switch (design) {
        @case ('banner') {
          <listing-seller-card-banner
            [seller]="seller.value()"
            [canWrite]="canWrite()"
            [options]="options"
            [about]="title()"
            (asked)="write()"
          />
        }
        @case ('bar') {
          <listing-seller-card-bar
            [seller]="seller.value()"
            [canWrite]="canWrite()"
            [options]="options"
            [listing]="offered.hasValue() ? offered.value() : undefined"
            (asked)="write()"
          />
        }
        @case ('contact-box') {
          <listing-seller-card-contact-box
            [seller]="seller.value()"
            [canWrite]="canWrite()"
            [options]="options"
            [about]="title()"
            [listingId]="listingId"
            (asked)="write()"
          />
        }
        @case ('centred') {
          <listing-seller-card-centred
            [seller]="seller.value()"
            [isTheirPage]="isTheirPage"
            [overlap]="options.overlap"
          />
        }
        @case ('form') {
          <listing-seller-card-form
            [seller]="seller.value()"
            [listingId]="listingId"
            [privacyAt]="options.privacyAt"
          />
        }
        @default {
          <listing-seller-card-detailed
            [seller]="seller.value()"
            [canWrite]="canWrite()"
            [options]="options"
            [about]="title()"
            (asked)="write()"
          />
        }
      }
    } @else if (seller.error() || offered.error()) {
      <core-error-message
        message="We couldn’t load this seller"
        (retry)="offered.reload(); seller.reload()"
      />
    } @else {
      <ds-loading-state
        [like]="isBox ? 'bar' : 'row'"
        [size]="isBox ? '20rem' : undefined"
        [label]="'Loading' | text"
      />
    }`,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
  `,
  host: { '[hidden]': `options.whenEmpty === 'hide' && (!subject)` },
})
export class SellerCardWidget {
  private readonly widget = injectWidget<SellerCardOptions>();
  private readonly store = inject(SellersStore);
  protected readonly offered = this.store.listing(() =>
    this.widget.context['sellerId']
      ? undefined
      : this.widget.context['listingId'],
  );
  private readonly sellerId = computed(
    () =>
      this.widget.context['sellerId'] ??
      (this.offered.hasValue() ? this.offered.value()?.sellerId : undefined),
  );
  private readonly actions = inject(Actions);
  private readonly session = inject(Session);
  protected readonly subject =
    this.widget.context['sellerId'] ?? this.widget.context['listingId'];
  protected readonly isTheirPage = Boolean(this.widget.context['sellerId']);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly design = this.widget.design ?? 'detailed';
  /** Those that stand above other things. They are about as high as each other. */
  protected readonly isBox = ['detailed', 'contact-box'].includes(this.design);
  protected readonly options = readSellerCardOptions(this.widget.options);
  protected readonly seller = this.store.one(() => this.sellerId());
  protected readonly title = computed(() =>
    this.offered.hasValue() ? this.offered.value()?.title : undefined,
  );
  protected readonly canWrite = computed(
    () =>
      this.actions.isAvailable('message.start') &&
      // Nobody writes to themselves.
      (this.seller.hasValue() ? this.seller.value()?.userId : undefined) !==
        this.session.user()?.id,
  );

  protected write(): void {
    const params = {
      sellerId: this.sellerId() ?? '',
      listingId: this.widget.context['listingId'] ?? '',
    };
    void this.actions.run({ name: 'message.start', params });
  }
}
