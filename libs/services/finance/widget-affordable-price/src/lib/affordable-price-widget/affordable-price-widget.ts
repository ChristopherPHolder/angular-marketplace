import { Component, computed, signal } from '@angular/core';
import { NumberPlay, PlayedNumber } from '@marketplace/core/forms/ui';
import { AmountPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { affordablePrice } from '@marketplace/services/finance/util';
import {
  AffordablePriceOptions,
  readAffordablePriceOptions,
} from '../affordable-price-options';

type Name = 'income' | 'costs' | 'loans' | 'savings' | 'months';

/** From here on somebody thinks of a home. */
const MANY_MONTHS = 120;

const questionsFor = (months: number): readonly PlayedNumber<Name>[] => [
  {
    name: 'income',
    label: 'What you get a month',
    unit: 'money',
    min: 0,
    max: 12_000,
    step: 100,
  },
  {
    name: 'costs',
    label: 'What you need a month',
    unit: 'money',
    min: 0,
    max: 8000,
    step: 50,
  },
  {
    name: 'loans',
    label: 'What you pay for other loans',
    unit: 'money',
    min: 0,
    max: 3000,
    step: 50,
  },
  months > MANY_MONTHS
    ? {
        name: 'savings',
        label: 'What you have already',
        unit: 'money',
        min: 0,
        max: 300_000,
        step: 5000,
      }
    : {
        name: 'savings',
        label: 'What you have already',
        unit: 'money',
        min: 0,
        max: 30_000,
        step: 500,
      },
  months > MANY_MONTHS
    ? {
        name: 'months',
        label: 'You pay it back over',
        unit: 'months',
        min: 120,
        max: 420,
        step: 12,
      }
    : {
        name: 'months',
        label: 'You pay it back over',
        unit: 'months',
        min: 6,
        max: 120,
        step: 6,
      },
];

/**
 * From what somebody earns to what they can look for. Nothing they say leaves
 * the browser.
 */
@Component({
  selector: 'services-affordable-price-widget',
  imports: [AmountPipe, Button, MarketLink, NumberPlay, TextPipe, WidgetFrame],
  templateUrl: './affordable-price-widget.html',
  styleUrl: './affordable-price-widget.scss',
})
export class AffordablePriceWidget {
  private readonly widget = injectWidget<AffordablePriceOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readAffordablePriceOptions(this.widget.options);

  protected readonly questions = questionsFor(this.options.months);
  protected readonly answers = signal<Readonly<Record<Name, number>>>({
    income: 2800,
    costs: 1900,
    loans: 0,
    savings: this.options.months > MANY_MONTHS ? 40_000 : 2000,
    months: this.options.months,
  });
  protected readonly result = computed(() => {
    const { savings, months, ...household } = this.answers();
    return affordablePrice({ household, savings, months });
  });
  protected readonly search = computed(() => ({
    'f.price': `..${this.result()?.price}`,
  }));

  protected change({ name, value }: { name: Name; value: number }): void {
    this.answers.update((answers) => ({ ...answers, [name]: value }));
  }
}
