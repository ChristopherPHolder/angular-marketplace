import { Component, computed, signal } from '@angular/core';
import { NumberPlay } from '@marketplace/core/forms/ui';
import {
  AmountPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  BUNDLE_SAVINGS_FIELDS,
  BundleSavingsNumbers,
  workOutBundleSavings,
} from '../bundle-savings-numbers';
import {
  BundleSavingsOptions,
  readBundleSavingsOptions,
} from '../bundle-savings-options';

/** What buying together saves. */
@Component({
  selector: 'quoting-bundle-savings-widget',
  imports: [AmountPipe, NumberPipe, NumberPlay, TextPipe],
  templateUrl: './bundle-savings-widget.html',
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
export class BundleSavingsWidget {
  private readonly widget = injectWidget<BundleSavingsOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readBundleSavingsOptions(this.widget.options);
  private readonly typed = signal<Partial<BundleSavingsNumbers>>({});
  protected readonly numbers = computed((): BundleSavingsNumbers => {
    const { single, bundle } = this.options;
    return { single, bundle, ...this.typed() };
  });
  protected readonly result = computed(() =>
    workOutBundleSavings(this.numbers()),
  );

  protected change({
    name,
    value,
  }: {
    readonly name: keyof BundleSavingsNumbers;
    readonly value: number;
  }): void {
    this.typed.update((typed) => ({ ...typed, [name]: value }));
  }
  protected readonly fields = BUNDLE_SAVINGS_FIELDS;
}
