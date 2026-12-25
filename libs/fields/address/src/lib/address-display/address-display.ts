import { Component, computed, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Link } from '@marketplace/design-system/link';
import { CountryPipe } from '@marketplace/fields/shared';
import { Address, linesOf, mapLinkOf, readAddress } from '../address';

/** Address on the page of a listing. */
@Component({
  selector: 'field-address-display',
  imports: [CountryPipe, Link, TextPipe],
  template: `
    @if (value(); as address) {
      <address>
        @for (line of lines(); track $index) {
          <div>{{ line }}</div>
        }
        <div>{{ address.country | country }}</div>
      </address>
      <a
        dsLink
        look="standalone"
        [href]="map()"
        [newTabLabel]="'opens in a new tab' | text"
        >{{ 'Show on a map' | text }}</a
      >
    }
  `,
  styles: `
    address {
      margin-block-end: var(--space);
      font-style: normal;
    }
  `,
})
export class AddressDisplay {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Address | undefined, unknown>(undefined, {
    transform: readAddress,
  });

  protected readonly lines = computed(() => {
    const address = this.value();
    return address ? linesOf(address) : [];
  });
  protected readonly map = computed(() => {
    const address = this.value();
    return address && mapLinkOf(address);
  });
}
