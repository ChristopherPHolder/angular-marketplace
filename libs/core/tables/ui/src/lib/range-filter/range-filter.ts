import { Component, computed, inject, input, model } from '@angular/core';
import { endsOf, rangeOf } from '@marketplace/core/tables/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Input } from '@marketplace/design-system/input';
import { UniqueIds } from '@marketplace/toolkit/ids';

/** From where to where, both of them optional. Its value is `100..500`. */
@Component({
  selector: 'core-range-filter',
  imports: [Input, TextPipe],
  templateUrl: './range-filter.html',
  styleUrl: './range-filter.scss',
})
export class RangeFilter {
  readonly label = input.required<string>();
  readonly type = input<'number' | 'date'>('number');
  readonly unit = input<string>();
  readonly value = model('');

  protected readonly id = inject(UniqueIds).next('core-range');
  protected readonly ends = computed(() => endsOf(this.value()));

  /** Somebody who starts with the higher end means the same. */
  protected narrow(from: string, to: string): void {
    const isTurned = from && to && this.isAfter(from, to);
    this.value.set(isTurned ? rangeOf(to, from) : rangeOf(from, to));
  }

  private isAfter(from: string, to: string): boolean {
    return this.type() === 'number' ? Number(from) > Number(to) : from > to;
  }
}
