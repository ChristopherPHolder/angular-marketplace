import { Component, computed, inject, signal } from '@angular/core';
import { AddressesStore } from '@marketplace/account/addresses/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { FormDrafts } from '@marketplace/core/forms/data-access';
import { FormValues } from '@marketplace/core/forms/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Link } from '@marketplace/design-system/link';
import { Radio, RadioOption } from '@marketplace/design-system/radio';
import { Skeleton, SkeletonGroup } from '@marketplace/design-system/skeleton';
import { Address } from '@marketplace/entities/address/model';
import { AddressTitlePipe } from '@marketplace/entities/address/ui';
import {
  AddressPickerOptions,
  readAddressPickerOptions,
} from '../address-picker-options';

/**
 * The places somebody saved. The chosen one fills in the form on the page,
 * such as the one at the checkout, while that form asks for one. Whoever has
 * none only sees the form.
 */
@Component({
  selector: 'account-address-picker-widget',
  imports: [
    AddressTitlePipe,
    ErrorMessage,
    Link,
    MarketLink,
    Radio,
    RadioOption,
    Skeleton,
    SkeletonGroup,
    TextPipe,
  ],
  template: `@if (!isAsked()) {
      <!-- The form is at another step, or there is none. -->
    } @else if (addresses.hasValue()) {
      @if (addresses.value().items; as places) {
        @if (places.length) {
          <ds-radio
            appearance="card"
            [label]="options.title | text"
            [value]="chosen()"
            (valueChange)="pick($event, places)"
          >
            @for (address of places; track address.id) {
              <ds-radio-option
                [value]="address.id"
                [description]="
                  address.recipient + ', ' + (address | addressTitle)
                "
                >{{ address.label }}</ds-radio-option
              >
            }
          </ds-radio>
          <p>
            {{ 'Or type another one.' | text }}
            <a dsLink coreMarketLink="account/addresses">{{
              'Change my addresses' | text
            }}</a>
          </p>
        }
      }
    } @else if (addresses.error()) {
      <core-error-message
        message="We couldn’t load your addresses"
        (retry)="addresses.reload()"
      />
    } @else if (addresses.isLoading()) {
      <ds-skeleton-group [label]="'Loading' | text">
        <ds-skeleton shape="block" height="4rem" />
        <ds-skeleton shape="block" height="4rem" />
      </ds-skeleton-group>
    }`,
  styles: `
    :host {
      display: block;
    }
    ds-skeleton + ds-skeleton {
      margin-block-start: calc(var(--space) * 3);
    }
    p {
      margin: calc(var(--space) * 3) 0 0;
      color: var(--color-text-muted);
    }
  `,
})
export class AddressPickerWidget {
  private readonly drafts = inject(FormDrafts);
  protected readonly options = readAddressPickerOptions(
    injectWidget<AddressPickerOptions>().options,
  );
  protected readonly addresses = inject(AddressesStore).mine();
  protected readonly chosen = signal('');
  protected readonly isAsked = computed(() =>
    this.drafts.isAsking(this.options.form, 'streetNumber'),
  );

  protected pick(id: string, places: readonly Address[]): void {
    const address = places.find((place) => place.id === id);
    if (!address) return;
    this.chosen.set(id);
    this.drafts.offer(this.options.form, answersOf(address));
  }
}

/** By the names forms use for them. */
const answersOf = ({
  recipient,
  street,
  postalCode,
  city,
  phone = '',
}: Address): FormValues => ({
  fullName: recipient,
  streetNumber: street,
  postalCode,
  city,
  phone,
});
