import { Component, computed, signal } from '@angular/core';
import { NumberPlay } from '@marketplace/core/forms/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  RESPONSE_TIME_FIELDS,
  ResponseTimeNumbers,
  workOutResponseTime,
} from '../response-time-numbers';
import {
  ResponseTimeOptions,
  readResponseTimeOptions,
} from '../response-time-options';

/** What the answering time means for your level. */
@Component({
  selector: 'seller-success-response-time-widget',
  imports: [NumberPipe, NumberPlay, TextPipe],
  template: `@if (!label) {
      <h2>{{ options.title | text }}</h2>
    }
    <div class="both">
      <core-number-play
        [fields]="fields"
        [values]="numbers()"
        (changed)="change($event)"
      />
      <div class="result" aria-live="polite">
        <span>{{ 'Hours spent waiting' | text }}</span>
        <strong>{{ result().total | number }}</strong>
        <p class="hint">{{ 'Under a day counts as fast.' | text }}</p>
      </div>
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
    .hint {
      margin: calc(var(--space) * 3) 0 0;
      color: var(--color-text-muted);
      font-size: 0.8125rem;
    }
  `,
})
export class ResponseTimeWidget {
  private readonly widget = injectWidget<ResponseTimeOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readResponseTimeOptions(this.widget.options);
  private readonly typed = signal<Partial<ResponseTimeNumbers>>({});
  protected readonly numbers = computed((): ResponseTimeNumbers => {
    const { hours, messages } = this.options;
    return { hours, messages, ...this.typed() };
  });
  protected readonly result = computed(() =>
    workOutResponseTime(this.numbers()),
  );

  protected change({
    name,
    value,
  }: {
    readonly name: keyof ResponseTimeNumbers;
    readonly value: number;
  }): void {
    this.typed.update((typed) => ({ ...typed, [name]: value }));
  }
  protected readonly fields = RESPONSE_TIME_FIELDS;
}
