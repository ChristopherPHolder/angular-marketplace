import { Component, computed, signal } from '@angular/core';
import { NumberPlay } from '@marketplace/core/forms/ui';
import { AmountPipe, TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  DISCOUNT_ASKED_FIELDS,
  DiscountAskedNumbers,
  workOutDiscountAsked,
} from '../discount-asked-numbers';
import {
  DiscountAskedOptions,
  readDiscountAskedOptions,
} from '../discount-asked-options';

/** What is left of the price after the asked discount. */
@Component({
  selector: 'quoting-discount-asked-widget',
  imports: [AmountPipe, NumberPlay, TextPipe],
  templateUrl: './discount-asked-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
    .both {
      display: grid;
      gap: calc(var(--space) * 6);
    }
    @container (width >= 44rem) {
      .both {
        grid-template-columns: 3fr 2fr;
      }
    }
    .result {
      align-self: start;
      padding: calc(var(--space) * 5);
      border: 1px solid var(--color-border);
      border-radius: var(--radius);
      background: var(--color-surface);
    }
    .result strong {
      display: block;
      margin-block-end: calc(var(--space) * 3);
      font: 700 2rem / 1.2 var(--font-heading);
    }
    dl {
      margin: 0;
    }
    dl div {
      display: flex;
      justify-content: space-between;
      gap: calc(var(--space) * 3);
      padding-block: var(--space);
    }
    dt {
      color: var(--color-text-muted);
    }
    dd {
      margin: 0;
      font-weight: 600;
    }
  `,
})
export class DiscountAskedWidget {
  private readonly widget = injectWidget<DiscountAskedOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readDiscountAskedOptions(this.widget.options);
  private readonly typed = signal<Partial<DiscountAskedNumbers>>({});
  protected readonly numbers = computed((): DiscountAskedNumbers => {
    const { total, discount } = this.options;
    return { total, discount, ...this.typed() };
  });
  protected readonly result = computed(() =>
    workOutDiscountAsked(this.numbers()),
  );

  protected change({
    name,
    value,
  }: {
    readonly name: keyof DiscountAskedNumbers;
    readonly value: number;
  }): void {
    this.typed.update((typed) => ({ ...typed, [name]: value }));
  }
  protected readonly fields = DISCOUNT_ASKED_FIELDS;
}
