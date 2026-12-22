import { Component, computed, input, output, signal } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import { FormValues } from '@marketplace/core/forms/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { PriceAlertOptions } from '../price-alert-options';
import { PRICE_ALERT_QUESTIONS } from '../price-alert-questions';

/**
 * The first question beside its button. The others follow once somebody
 * starts.
 */
@Component({
  selector: 'listing-price-alert-one-line',
  imports: [SchemaForm, TextPipe],
  template: `<div class="line">
    <strong>{{ options().title | text }}</strong>
    <core-schema-form
      [schema]="shown()"
      [submitLabel]="isStarted() ? options().submit : 'Go on'"
      [value]="answers()"
      [busy]="busy()"
      (submitted)="answer($event)"
    />
  </div>`,
  styles: `
    .line {
      display: grid;
      gap: calc(var(--space) * 3);
      padding: calc(var(--space) * 4);
      border-block: 1px solid var(--color-border);
    }
    @container (width >= 40rem) {
      .line {
        grid-template-columns: 1fr 2fr;
      }
    }
  `,
})
export class PriceAlertOneLine {
  readonly options = input.required<PriceAlertOptions>();
  readonly busy = input.required<boolean>();
  readonly submitted = output<FormValues>();

  protected readonly isStarted = signal(
    PRICE_ALERT_QUESTIONS.fields.length < 2,
  );
  protected readonly answers = signal<FormValues>({});
  protected readonly shown = computed(() =>
    this.isStarted()
      ? PRICE_ALERT_QUESTIONS
      : { fields: PRICE_ALERT_QUESTIONS.fields.slice(0, 1) },
  );

  protected answer(answers: FormValues): void {
    if (this.isStarted()) return this.submitted.emit(answers);
    this.answers.set(answers);
    this.isStarted.set(true);
  }
}
