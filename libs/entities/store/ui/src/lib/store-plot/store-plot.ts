import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Store } from '@marketplace/entities/store/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { StoreTitlePipe } from '../store-title-pipe';

/** Where the stores are, drawn in relation to each other, with a list beside it. */
@Component({
  selector: 'entity-store-plot',
  imports: [MarketLink, NumberPipe, StoreTitlePipe, TextPipe],
  templateUrl: './store-plot.html',
  styleUrl: './store-plot.scss',
})
export class StorePlot {
  readonly stores = input.required<readonly Store[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly chosen = signal<string | undefined>(undefined);
  protected readonly points = computed(() => {
    const placed = this.stores().flatMap((one) =>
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
