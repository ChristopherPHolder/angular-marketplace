import { Component, computed, inject, input, output } from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Checkbox } from '@marketplace/design-system/checkbox';
import {
  REGIONS,
  RegionTerms as Terms,
  toggleRegion,
} from '@marketplace/entities/listing/model';

type NumberOfTerms = 'shipping' | 'fromDays' | 'toDays' | 'amount';

/** Where it can be sent, what that costs, how long it takes, and a price of its own there. */
@Component({
  selector: 'selling-region-terms',
  imports: [Checkbox, TextPipe],
  templateUrl: './region-terms.html',
  styleUrl: './region-terms.scss',
})
export class RegionTerms {
  protected readonly currency = inject(MarketStore).configuration().currency;

  readonly terms = input.required<readonly Terms[]>();
  /** What it costs where no other price stands. */
  readonly amount = input<number | null>(null);
  readonly changed = output<readonly Terms[]>();

  protected readonly regions = computed(() =>
    REGIONS.map((one) => ({
      ...one,
      terms: this.terms().find(({ region }) => region === one.region),
    })),
  );

  protected toggle(region: string): void {
    this.changed.emit(toggleRegion(this.terms(), region));
  }

  protected write(region: string, name: NumberOfTerms, event: Event): void {
    const text = (event.target as HTMLInputElement).value;
    const number = Math.max(0, Number(text) || 0);
    this.changed.emit(
      this.terms().map((one) =>
        one.region === region
          ? {
              ...one,
              [name]: name === 'amount' && !number ? undefined : number,
            }
          : one,
      ),
    );
  }
}
