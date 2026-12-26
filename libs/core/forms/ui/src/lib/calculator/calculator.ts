import { Component, computed, input, signal } from '@angular/core';
import { AmountPipe, TextPipe } from '@marketplace/core/localization/ui';
import { NumberPlay, PlayedNumber } from '../number-play/number-play';

/** One number that comes out. */
export interface Outcome<Name extends string = string> {
  readonly name: Name;
  readonly label: string;
  /** `money`, `%` or a word such as `months`. Without it, just the number. */
  readonly unit?: string;
}

/**
 * Numbers to play with, and beside them what they come to. The first outcome is
 * the one people came for.
 */
@Component({
  selector: 'core-calculator',
  imports: [AmountPipe, NumberPlay, TextPipe],
  template: `
    <core-number-play
      [fields]="fields()"
      [values]="numbers()"
      (changed)="change($event.name, $event.value)"
    />
    <div class="result" aria-live="polite">
      <span>{{ outcomes()[0].label | text }}</span>
      <strong>{{
        result()[outcomes()[0].name] | amount: outcomes()[0].unit
      }}</strong>
      @if (outcomes().length > 1) {
        <dl>
          @for (one of outcomes().slice(1); track one.name) {
            <div>
              <dt>{{ one.label | text }}</dt>
              <dd>{{ result()[one.name] | amount: one.unit }}</dd>
            </div>
          }
        </dl>
      }
      @if (hint(); as hint) {
        <p>{{ hint | text }}</p>
      }
    </div>
  `,
  styleUrl: './calculator.scss',
})
export class Calculator<Name extends string, Result extends string> {
  readonly fields = input.required<readonly PlayedNumber<Name>[]>();
  /** Where the numbers are until somebody changes them. */
  readonly start = input.required<Readonly<Record<Name, number>>>();
  readonly workOut =
    input.required<
      (
        numbers: Readonly<Record<Name, number>>,
      ) => Readonly<Record<Result, number>>
    >();
  readonly outcomes = input.required<readonly Outcome<Result>[]>();
  /** What to know about the result. */
  readonly hint = input<string>();

  private readonly changed = signal<Partial<Record<Name, number>>>({});
  protected readonly numbers = computed(() => {
    const start = this.start();
    const names = this.fields().map(({ name }) => name);
    return {
      ...(Object.fromEntries(
        names.map((name) => [name, start[name]]),
      ) as Record<Name, number>),
      ...this.changed(),
    };
  });
  protected readonly result = computed(() => this.workOut()(this.numbers()));

  protected change(name: Name, value: number): void {
    this.changed.update((changed) => ({ ...changed, [name]: value }));
  }
}
