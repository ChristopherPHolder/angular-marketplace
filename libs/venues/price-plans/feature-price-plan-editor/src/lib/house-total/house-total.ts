import { Component, computed, inject, input, signal } from '@angular/core';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Slider } from '@marketplace/design-system/slider';
import { Money } from '@marketplace/toolkit/money';
import { PriceDraft } from '@marketplace/venues/price-plans/data-access';

/** What these prices bring: sold out, and when only a part is sold. */
@Component({
  selector: 'venues-house-total',
  imports: [MoneyPipe, Slider, TextPipe],
  template: `
    <dl>
      <dt>{{ 'Sold out' | text }}</dt>
      <dd>{{ full() | money }}</dd>
      <dt>{{ shareText() }}</dt>
      <dd aria-live="polite">{{ partly() | money }}</dd>
    </dl>
    <ds-slider
      [label]="'How much is sold' | text"
      [min]="10"
      [max]="100"
      [step]="5"
      [format]="percent"
      [(value)]="share"
    />
    <small>{{ 'All at the full price, before fees and taxes.' | text }}</small>
  `,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 2);
    }

    dl {
      display: grid;
      grid-template-columns: 1fr auto;
      gap: calc(var(--space) * 1) calc(var(--space) * 4);
      margin: 0;
    }

    dd {
      margin: 0;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
      text-align: end;
    }

    small {
      color: var(--color-text-muted);
    }
  `,
})
export class HouseTotal {
  readonly currency = input.required<string>();

  private readonly draft = inject(PriceDraft);
  private readonly texts = inject(Texts);
  protected readonly share = signal(80);
  protected readonly full = computed(
    (): Money => ({ amount: this.draft.full(), currency: this.currency() }),
  );
  protected readonly partly = computed(
    (): Money => ({
      amount: Math.round((this.draft.full() * this.share()) / 100),
      currency: this.currency(),
    }),
  );
  protected readonly percent = (value: number) => `${value} %`;
  protected readonly shareText = computed(() =>
    this.texts.text('When {share} is sold', {
      share: this.percent(this.share()),
    }),
  );
}
