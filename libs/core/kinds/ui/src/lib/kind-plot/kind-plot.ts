import { Component, computed, input, signal } from '@angular/core';
import { Kind, Thing, spotField, valueOf } from '@marketplace/core/kinds/util';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { ThingsPipe } from '../things-pipe';

interface Spot {
  readonly latitude: number;
  readonly longitude: number;
}

/** Where they are, drawn in relation to each other, with a list beside it. */
@Component({
  selector: 'core-kind-plot',
  imports: [MarketLink, NumberPipe, TextPipe, ThingsPipe],
  templateUrl: './kind-plot.html',
  styleUrl: './kind-plot.scss',
})
export class KindPlot<T extends Thing> {
  readonly kind = input.required<Kind<T>>();
  readonly all = input.required<readonly T[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly chosen = signal<string | undefined>(undefined);
  protected readonly points = computed(() => {
    const field = spotField(this.kind());
    const placed = this.all().flatMap((one) => {
      const spot = field && (valueOf(one, field.name) as Spot | undefined);
      return spot ? [{ one, ...spot }] : [];
    });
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
