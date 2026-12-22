import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Address, addressLines } from '@marketplace/entities/address/model';

/** What people look for in an address. Cards, headers and hover cards share it. */
@Component({
  selector: 'entity-address-highlight',
  imports: [Icon, TextPipe],
  templateUrl: './address-highlight.html',
  styleUrl: './address-highlight.scss',
})
export class AddressHighlight {
  readonly address = input.required<Address>();

  protected readonly lines = computed(() => addressLines(this.address()));
}
