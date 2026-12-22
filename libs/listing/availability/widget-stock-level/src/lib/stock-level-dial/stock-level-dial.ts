import { Component, computed, input } from '@angular/core';
import { Gauge } from '@marketplace/core/charts/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { StockLevelLevel, StockLevelOptions } from '../stock-level-options';
import { StockLevelStanding } from '../stock-level-standing';

/** A needle on a half circle, as in a car. */
@Component({
  selector: 'listing-stock-level-dial',
  imports: [Gauge, TextPipe],
  template: `<core-gauge
      [label]="options().title | text"
      [height]="180"
      [value]="standing().value"
      [max]="highest()"
    />
    <p>
      <strong>{{ standing().name | text }}</strong
      ><span>{{ standing().text | text }}</span>
    </p>`,
  styles: `
    :host {
      display: block;
      max-inline-size: 24rem;
      margin-inline: auto;
      text-align: center;
    }
    p {
      display: grid;
      margin: 0;
    }
    strong {
      font: 600 1.25rem var(--font-heading);
    }
    span {
      color: var(--color-text-muted);
    }
  `,
})
export class StockLevelDial {
  readonly options = input.required<StockLevelOptions>();
  readonly standing = input.required<StockLevelStanding>();
  readonly levels = input.required<readonly StockLevelLevel[]>();

  /** Numbers may go beyond where the last level starts. */
  protected readonly highest = computed(() =>
    Math.max(this.standing().value, (this.levels().at(-1)?.from ?? 0) * 1.25),
  );
}
