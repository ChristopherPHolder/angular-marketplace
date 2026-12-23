import { Component, computed, signal } from '@angular/core';
import { NumberPlay } from '@marketplace/core/forms/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  TURNAROUND_TIME_FIELDS,
  TurnaroundTimeNumbers,
  workOutTurnaroundTime,
} from '../turnaround-time-numbers';
import {
  TurnaroundTimeOptions,
  readTurnaroundTimeOptions,
} from '../turnaround-time-options';

/** How long the queue takes at this pace. */
@Component({
  selector: 'sourcing-turnaround-time-widget',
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
        <span>{{ 'Working days' | text }}</span>
        <strong>{{ result().days | number }}</strong>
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
  `,
})
export class TurnaroundTimeWidget {
  private readonly widget = injectWidget<TurnaroundTimeOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readTurnaroundTimeOptions(this.widget.options);
  private readonly typed = signal<Partial<TurnaroundTimeNumbers>>({});
  protected readonly numbers = computed((): TurnaroundTimeNumbers => {
    const { waiting, perDay } = this.options;
    return { waiting, perDay, ...this.typed() };
  });
  protected readonly result = computed(() =>
    workOutTurnaroundTime(this.numbers()),
  );

  protected change({
    name,
    value,
  }: {
    readonly name: keyof TurnaroundTimeNumbers;
    readonly value: number;
  }): void {
    this.typed.update((typed) => ({ ...typed, [name]: value }));
  }
  protected readonly fields = TURNAROUND_TIME_FIELDS;
}
