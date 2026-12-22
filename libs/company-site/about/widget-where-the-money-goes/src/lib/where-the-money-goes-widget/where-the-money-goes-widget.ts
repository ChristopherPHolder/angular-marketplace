import { Component, computed, inject, signal } from '@angular/core';
import { shareOut } from '@marketplace/company-site/about/util';
import { CompanyTextPipe, Part } from '@marketplace/company-site/parts/ui';
import { AmountPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Slider } from '@marketplace/design-system/slider';
import { BarPart, ShareBar } from '../share-bar/share-bar';
import {
  MoneyShare,
  WhereTheMoneyGoesOptions,
  readWhereTheMoneyGoesOptions,
} from '../where-the-money-goes-options';

/**
 * Who gets how much of a price, and what the company does with its own part.
 * People move the price and see all of it change, to the cent.
 */
@Component({
  selector: 'company-site-where-the-money-goes-widget',
  imports: [AmountPipe, CompanyTextPipe, Part, ShareBar, Slider, TextPipe],
  templateUrl: './where-the-money-goes-widget.html',
  styleUrl: './where-the-money-goes-widget.scss',
})
export class WhereTheMoneyGoesWidget {
  private readonly widget = injectWidget<WhereTheMoneyGoesOptions>();
  private readonly texts = inject(Texts);

  protected readonly options = readWhereTheMoneyGoesOptions(
    this.widget.options,
  );
  protected readonly heading = this.widget.label ? '' : this.options.heading;
  protected readonly amount = signal(this.options.amount);

  private readonly ofThePrice = computed(() => {
    const { others, ownPercent } = this.options;
    return shareOut(this.amount(), [
      ownPercent,
      ...others.map(({ percent }) => percent),
    ]);
  });
  protected readonly own = computed(() => this.ofThePrice().amounts[0]);

  protected readonly price = computed<readonly BarPart[]>(() => {
    const { sellerLabel, ownLabel, others } = this.options;
    const { amounts, rest } = this.ofThePrice();
    return [
      { label: sellerLabel, amount: rest },
      ...partsOf(others, amounts.slice(1)),
      { label: ownLabel, amount: amounts[0], stands: true },
    ];
  });
  protected readonly ours = computed<readonly BarPart[]>(() => {
    const { uses, profitLabel } = this.options;
    const { amounts, rest } = shareOut(
      this.own(),
      uses.map(({ percent }) => percent),
    );
    return [
      ...partsOf(uses, amounts),
      { label: profitLabel, amount: rest, stands: true },
    ];
  });

  protected readonly inMoney = (value: number) =>
    this.texts.amount(value, 'money');
}

const partsOf = (
  shares: readonly MoneyShare[],
  amounts: readonly number[],
): readonly BarPart[] =>
  shares.map(({ label, note }, index) => ({
    label,
    note,
    amount: amounts[index],
  }));
