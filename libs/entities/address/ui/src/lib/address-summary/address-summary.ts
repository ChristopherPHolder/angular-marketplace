import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Icon } from '@marketplace/design-system/icon';
import {
  ADDRESS_USE_OPTIONS,
  Address,
  addressOption,
} from '@marketplace/entities/address/model';

/** Everything known about it, for a details page or a print. Leaves out what isn't filled in. */
@Component({
  selector: 'entity-address-summary',
  imports: [Badge, Icon, NumberPipe, TextPipe],
  templateUrl: './address-summary.html',
  styleUrl: './address-summary.scss',
})
export class AddressSummary {
  readonly address = input.required<Address>();

  protected readonly useOption = computed(() =>
    addressOption(ADDRESS_USE_OPTIONS, this.address().use),
  );
}
