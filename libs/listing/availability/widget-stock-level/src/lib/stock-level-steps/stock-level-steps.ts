import { Component, computed, inject, input } from '@angular/core';
import { AmountPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Scale } from '@marketplace/design-system/scale';
import { StockLevelLevel, StockLevelOptions } from '../stock-level-options';
import { StockLevelStanding } from '../stock-level-standing';

/** The whole scale, with this one marked on it. */
@Component({
  selector: 'listing-stock-level-steps',
  imports: [AmountPipe, Scale, TextPipe],
  template: `<p class="value">{{ standing().value | amount: 'left' }}</p>
    <ds-scale
      [label]="options().title | text"
      [levels]="names()"
      [current]="standing().level"
    />
    <p class="text">{{ standing().text | text }}</p>`,
  styles: `
    .value {
      margin: 0 0 calc(var(--space) * 2);
      font: 600 1.75rem / 1.2 var(--font-heading);
    }
    .text {
      max-inline-size: 60ch;
      margin: calc(var(--space) * 3) 0 0;
      color: var(--color-text-muted);
    }
  `,
})
export class StockLevelSteps {
  readonly options = input.required<StockLevelOptions>();
  readonly standing = input.required<StockLevelStanding>();
  readonly levels = input.required<readonly StockLevelLevel[]>();

  private readonly texts = inject(Texts);
  protected readonly names = computed(() =>
    this.levels().map(({ name }) => this.texts.text(name)),
  );
}
