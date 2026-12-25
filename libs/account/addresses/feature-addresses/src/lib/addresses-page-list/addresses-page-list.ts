import { Component, input, output } from '@angular/core';
import { KindCard } from '@marketplace/core/kinds/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Address } from '@marketplace/entities/address/model';
import { ADDRESS_VIEWS } from '@marketplace/entities/address/ui';

/** Every address as a card, with what can be done with it. */
@Component({
  selector: 'account-addresses-page-list',
  imports: [Button, KindCard, TextPipe],
  template: `<ul>
    @for (address of addresses(); track address.id) {
      <li>
        <core-kind-card [views]="addressViews" [one]="address">
          <button
            slot="actions"
            type="button"
            dsButton
            variant="secondary"
            size="small"
            [attr.aria-label]="'Change {name}' | text: { name: address.label }"
            (click)="edited.emit(address)"
          >
            {{ 'Change' | text }}
          </button>
          <button
            slot="actions"
            type="button"
            dsButton
            variant="ghost"
            size="small"
            [attr.aria-label]="'Remove {name}' | text: { name: address.label }"
            (click)="removed.emit(address)"
          >
            {{ 'Remove' | text }}
          </button>
          @if (!address.preferred) {
            <button
              slot="actions"
              type="button"
              dsButton
              variant="ghost"
              size="small"
              (click)="preferred.emit(address)"
            >
              {{ 'Suggest first' | text }}
            </button>
          }
        </core-kind-card>
      </li>
    }
  </ul>`,
  styles: `
    ul {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 19rem), 1fr));
      gap: calc(var(--space) * 4);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    entity-address-card {
      block-size: 100%;
    }
  `,
})
export class AddressesPageList {
  protected readonly addressViews = ADDRESS_VIEWS;
  readonly addresses = input.required<readonly Address[]>();
  readonly edited = output<Address>();
  readonly removed = output<Address>();
  readonly preferred = output<Address>();
}
