import { Component, computed, input, output, signal } from '@angular/core';
import { AmountPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { FormField } from '@marketplace/design-system/form-field';
import { Input } from '@marketplace/design-system/input';
import { NumberInput } from '@marketplace/design-system/number-input';
import { Select } from '@marketplace/design-system/select';
import { Textarea } from '@marketplace/design-system/textarea';
import {
  Damage,
  InsuranceChoice,
  RISKS,
  Risk,
  payoutFor,
} from '@marketplace/services/insurance/util';

/** What happened, when, and what it costs. It says at once what comes back. */
@Component({
  selector: 'services-damage-form',
  imports: [
    AmountPipe,
    Button,
    FormField,
    Input,
    NumberInput,
    Select,
    TextPipe,
    Textarea,
  ],
  templateUrl: './damage-form.html',
  styleUrl: './damage-form.scss',
})
export class DamageForm {
  readonly choice = input.required<InsuranceChoice>();
  /** No later than this. */
  readonly today = input.required<string>();
  readonly busy = input(false);
  readonly sent = output<Omit<Damage, 'id' | 'pays'>>();

  protected readonly risks = RISKS;
  protected readonly risk = signal<Risk>('Theft');
  protected readonly happenedOn = signal('');
  protected readonly cost = signal<number | null>(null);
  protected readonly text = signal('');
  protected readonly wasSent = signal(false);

  protected readonly payout = computed(() =>
    payoutFor(this.choice(), this.risk(), this.cost() ?? 0),
  );
  protected readonly dayProblem = computed(() => {
    const day = this.happenedOn();
    if (!day) return 'Say when it happened';
    return day > this.today() ? 'That day hasn’t come yet' : undefined;
  });
  protected readonly costProblem = computed(() =>
    this.cost() ? undefined : 'Say about what it costs',
  );

  protected setRisk(value: string): void {
    this.risk.set(RISKS.find((risk) => risk === value) ?? RISKS[0]);
  }

  protected send(event: Event): void {
    event.preventDefault();
    this.wasSent.set(true);
    const cost = this.cost();
    if (this.dayProblem() || !cost) return;
    this.sent.emit({
      risk: this.risk(),
      happenedOn: this.happenedOn(),
      cost,
      text: this.text(),
    });
  }
}
