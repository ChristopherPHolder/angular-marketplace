import {
  Component,
  booleanAttribute,
  computed,
  inject,
  input,
  linkedSignal,
  output,
  signal,
} from '@angular/core';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Alert } from '@marketplace/design-system/alert';
import { Badge } from '@marketplace/design-system/badge';
import { Button } from '@marketplace/design-system/button';
import { FormField } from '@marketplace/design-system/form-field';
import { Radio, RadioOption } from '@marketplace/design-system/radio';
import { Slider } from '@marketplace/design-system/slider';
import { Textarea } from '@marketplace/design-system/textarea';
import {
  DisputeDecision as Decision,
  OUTCOMES,
  Outcome,
  paidBack,
} from '@marketplace/operations/disputes/util';
import { Money } from '@marketplace/toolkit/money';

/** Who gets the money, how much of it, and what both sides read about it. */
@Component({
  selector: 'operations-dispute-decision',
  imports: [
    Alert,
    Badge,
    Button,
    FormField,
    MoneyPipe,
    Radio,
    RadioOption,
    Slider,
    TextPipe,
    Textarea,
  ],
  templateUrl: './dispute-decision.html',
  styleUrl: './dispute-decision.scss',
})
export class DisputeDecision {
  readonly amount = input.required<Money>();
  /** What the facts point to. It is chosen already, and easy to change. */
  readonly suggested = input<Outcome>();
  readonly busy = input(false, { transform: booleanAttribute });
  readonly problem = input<string>();
  readonly decided = output<Decision>();

  private readonly texts = inject(Texts);
  protected readonly outcomes = OUTCOMES;
  protected readonly outcome = linkedSignal<Outcome | ''>(
    () => this.suggested() ?? '',
  );
  /** Of the amount, for the buyer. */
  protected readonly share = signal(50);
  /** Another outcome brings its own words. */
  protected readonly words = linkedSignal(() => {
    const chosen = OUTCOMES.find(({ value }) => value === this.outcome());
    return chosen ? this.texts.text(chosen.words) : '';
  });

  protected readonly back = computed(() =>
    paidBack(this.amount(), this.outcome() || 'seller', this.share()),
  );
  protected readonly kept = computed(
    (): Money => ({
      ...this.amount(),
      amount:
        Math.round((this.amount().amount - this.back().amount) * 100) / 100,
    }),
  );

  protected decide(event: Event): void {
    event.preventDefault();
    const outcome = this.outcome();
    const words = this.words().trim();
    if (!outcome || !words || this.busy()) return;
    this.decided.emit({
      outcome,
      ...(outcome === 'split' && { share: this.share() }),
      words,
    });
  }
}
