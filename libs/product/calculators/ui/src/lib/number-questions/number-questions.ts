import { Component, computed, inject, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Slider } from '@marketplace/design-system/slider';
import { Answers, Question } from '@marketplace/product/calculators/util';

/** A slider for everything somebody can set, with what it stands at. */
@Component({
  selector: 'product-number-questions',
  imports: [Slider, TextPipe],
  template: `
    @for (one of sliders(); track one.name) {
      <div>
        <span aria-hidden="true">{{ one.label | text }}</span>
        <ds-slider
          showValue
          [label]="one.label | text"
          [min]="one.min"
          [max]="one.max"
          [step]="one.step"
          [format]="one.format"
          [value]="answers()[one.name]"
          (valueChange)="say(one.name, $event)"
        />
      </div>
    }
  `,
  styles: `
    :host {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 15rem), 1fr));
      gap: calc(var(--space) * 4) calc(var(--space) * 8);
    }
    span {
      display: block;
      margin-block-end: var(--space);
      font-size: 0.9375rem;
    }
  `,
  host: { role: 'group' },
})
export class NumberQuestions {
  private readonly texts = inject(Texts);

  readonly of = input.required<readonly Question[]>();
  /** With one for every question. */
  readonly answers = input.required<Answers>();
  /** Only what changed. */
  readonly said = output<Answers>();

  protected readonly sliders = computed(() =>
    this.of().map((question) => ({
      ...question,
      format: (value: number) => this.texts.amount(value, question.unit),
    })),
  );

  protected say(name: string, value: number): void {
    this.said.emit({ [name]: value });
  }
}
