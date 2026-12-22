import { Component, computed, signal } from '@angular/core';
import { CheckAnswer, QuickCheck } from '@marketplace/core/forms/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  NumberFieldOptions,
  readNumberFieldOptions,
} from '../number-field-options';

const answerTo: (
  asked: string,
) => Pick<CheckAnswer, 'isGood' | 'note'> | undefined = (asked) => {
  const digits = asked.replace(/[\s-]/g, '');
  if (/^(978|979)\d{10}$/.test(digits))
    return {
      isGood: true,
      note: 'It belongs to a book. The same edition has the same number everywhere.',
    };
  if (/^\d{13}$|^\d{8}$/.test(digits))
    return {
      isGood: true,
      note: 'It is on every package of the same article.',
    };
  if (/^(?=.*\d)[A-Z0-9]{5,20}$/i.test(digits))
    return {
      isGood: true,
      note: 'It looks like a part or serial number. Sellers often write them into the description.',
    };
  return undefined;
};

/**
 * Says what kind of number somebody has in front of them, and where to go on
 * with it.
 */
@Component({
  selector: 'search-number-field-widget',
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
export class NumberFieldWidget {
  private readonly widget = injectWidget<NumberFieldOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readNumberFieldOptions(this.widget.options);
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
        ? '{answer} is a number we can look for.'
        : '{answer} is too short to be one. Look at the label or the bill.',
      note,
    });
  }
  protected readonly examples = computed(() =>
    this.options.examples.map((one) => one.text),
  );
}
