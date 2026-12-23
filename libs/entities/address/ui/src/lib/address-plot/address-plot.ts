import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Address } from '@marketplace/entities/address/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { AddressTitlePipe } from '../address-title-pipe';

/** Where the addresses are, drawn in relation to each other, with a list beside it. */
@Component({
  selector: 'entity-address-plot',
  imports: [AddressTitlePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './address-plot.html',
  styleUrl: './address-plot.scss',
})
export class AddressPlot {
  readonly addresses = input.required<readonly Address[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly chosen = signal<string | undefined>(undefined);
  protected readonly points = computed(() => {
    const placed = this.addresses().flatMap((one) =>
      one.coordinates ? [{ one, ...one.coordinates }] : [],
    );
    const latitudes = placed.map(({ latitude }) => latitude);
    const longitudes = placed.map(({ longitude }) => longitude);
    const south = Math.min(...latitudes);
    const west = Math.min(...longitudes);
    const high = Math.max(...latitudes) - south || 1;
    const wide = Math.max(...longitudes) - west || 1;
    return placed.map((point) => ({
      ...point,
      x: 5 + ((point.longitude - west) / wide) * 90,
      y: 65 - ((point.latitude - south) / high) * 60,
    }));
  });
}
