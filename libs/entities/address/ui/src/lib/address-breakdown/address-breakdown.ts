import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  ADDRESS_USE_OPTIONS,
  Address,
} from '@marketplace/entities/address/model';

/** How many addresses there are of each kind. */
@Component({
  selector: 'entity-address-breakdown',
  imports: [NumberPipe, TextPipe],
  templateUrl: './address-breakdown.html',
  styleUrl: './address-breakdown.scss',
})
export class AddressBreakdown {
  readonly addresses = input.required<readonly Address[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'use'>('use');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      ADDRESS_USE_OPTIONS;
    const all = this.addresses();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
      };
    });
  });
}
