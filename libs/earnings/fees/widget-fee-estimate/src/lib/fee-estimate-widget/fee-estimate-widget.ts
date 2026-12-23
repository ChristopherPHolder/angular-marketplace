import { Component, computed, signal } from '@angular/core';
import { CheckAnswer, QuickCheck } from '@marketplace/core/forms/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  FeeEstimateOptions,
  readFeeEstimateOptions,
} from '../fee-estimate-options';

const answerTo: (
  asked: string,
) => Pick<CheckAnswer, 'isGood' | 'note'> | undefined = (asked) => {
  const price = Number(asked);
  return price > 0
    ? { isGood: true, note: `${Math.round(price * 8) / 100}` }
    : undefined;
};

/** What the marketplace keeps of a sale, before anything is listed. */
@Component({
  selector: 'earnings-fee-estimate-widget',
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
export class FeeEstimateWidget {
  private readonly widget = injectWidget<FeeEstimateOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readFeeEstimateOptions(this.widget.options);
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
        ? 'We keep 8 percent of {answer}'
        : 'Type a price as a number, not {answer}',
      note,
    });
  }
  protected readonly examples = computed(() =>
    this.options.examples.map((one) => one.text),
  );
}
