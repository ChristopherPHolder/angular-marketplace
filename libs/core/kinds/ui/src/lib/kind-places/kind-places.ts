import { Component, computed, input, signal } from '@angular/core';
import {
  Kind,
  Thing,
  groupedBy,
  placeField,
  valueOf,
} from '@marketplace/core/kinds/util';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { KindName } from '../kind-name/kind-name';
import { ThingsPipe } from '../things-pipe';

/** Gathered by the place they belong to. */
@Component({
  selector: 'core-kind-places',
  imports: [KindName, NumberPipe, TextPipe, ThingsPipe],
  templateUrl: './kind-places.html',
  styleUrl: './kind-places.scss',
})
export class KindPlaces<T extends Thing> {
  readonly kind = input.required<Kind<T>>();
  readonly all = input.required<readonly T[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly field = computed(() => placeField(this.kind()));
  protected readonly search = signal('');
  protected readonly places = computed(() => {
    const field = this.field();
    if (!field) return [];
    const wanted = this.search().trim().toLowerCase();
    return groupedBy(this.all(), (one) =>
      String(valueOf(one, field.name) ?? ''),
    )
      .filter(({ key }) => key.toLowerCase().includes(wanted))
      .sort((a, b) => b.all.length - a.all.length);
  });
}
