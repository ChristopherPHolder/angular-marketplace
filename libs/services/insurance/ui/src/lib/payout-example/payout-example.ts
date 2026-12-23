import {
  Component,
  computed,
  input,
  linkedSignal,
  signal,
} from '@angular/core';
import { AmountPipe, TextPipe } from '@marketplace/core/localization/ui';
import { FormField } from '@marketplace/design-system/form-field';
import { Select } from '@marketplace/design-system/select';
import { Slider } from '@marketplace/design-system/slider';
import {
  InsuranceChoice,
  RISKS,
  Risk,
  payoutFor,
} from '@marketplace/services/insurance/util';

/** Lets people try out what a cover is good for, before they need it. */
@Component({
  selector: 'services-payout-example',
  imports: [AmountPipe, FormField, Select, Slider, TextPipe],
  templateUrl: './payout-example.html',
  styleUrl: './payout-example.scss',
})
export class PayoutExample {
  readonly choice = input.required<InsuranceChoice>();

  protected readonly risks = RISKS;
  protected readonly risk = signal<Risk>('Theft');
  /** Half of what it is worth, until somebody says otherwise. */
  protected readonly cost = linkedSignal(() =>
    Math.round(this.choice().worth / 2),
  );
  protected readonly step = computed(() =>
    Math.max(1, Math.round(this.choice().worth / 50)),
  );
  protected readonly payout = computed(() =>
    payoutFor(this.choice(), this.risk(), this.cost()),
  );
  protected readonly share = computed(
    () => (this.payout().pays / Math.max(1, this.cost())) * 100,
  );

  protected setRisk(value: string): void {
    this.risk.set(RISKS.find((risk) => risk === value) ?? RISKS[0]);
  }
}
