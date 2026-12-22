import { Component, computed, signal } from '@angular/core';
import { CheckAnswer, QuickCheck } from '@marketplace/core/forms/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  GiftCardBalanceOptions,
  readGiftCardBalanceOptions,
} from '../gift-card-balance-options';

const answerTo: (
  asked: string,
) => Pick<CheckAnswer, 'isGood' | 'note'> | undefined = (asked) => {
  const code = asked.replace(/[\s-]/g, '').toUpperCase();
  return /^GC[A-Z0-9]{8}$/.test(code)
    ? {
        isGood: true,
        note: 'Type it in at the checkout. What is left stays on the card.',
      }
    : undefined;
};

/** Whether a gift card is one of ours, and how to use it. */
@Component({
  selector: 'purchase-gift-card-balance-widget',
  imports: [QuickCheck, TextPipe],
  template: `@if (!label) {
      <h2>{{ options.title | text }}</h2>
    }
    <div class="view">
      <core-quick-check
        [question]="options.question | text"
        [submitLabel]="'Check' | text"
        [examples]="examples()"
        [answer]="answer()"
        (asked)="check($event)"
      />
    </div>`,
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
    .view {
      display: block;
      max-inline-size: 40rem;
    }
  `,
})
export class GiftCardBalanceWidget {
  private readonly widget = injectWidget<GiftCardBalanceOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readGiftCardBalanceOptions(this.widget.options);
  protected readonly answer = signal<CheckAnswer | undefined>(undefined);

  protected check(asked: string): void {
    if (!asked.trim()) return this.answer.set(undefined);
    const { isGood, note } = answerTo(asked.trim()) ?? {
      isGood: false,
      note: '',
    };
    this.answer.set({
      asked,
      isGood,
      text: isGood
        ? '{answer} is one of our gift cards'
        : '{answer} isn’t one of ours. They start with GC and have ten signs',
      note,
    });
  }
  protected readonly examples = computed(() =>
    this.options.examples.map((one) => one.text),
  );
}
