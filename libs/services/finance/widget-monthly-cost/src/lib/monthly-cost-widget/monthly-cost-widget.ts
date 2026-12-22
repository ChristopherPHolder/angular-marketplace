import { Component, computed, inject, signal } from '@angular/core';
import { AmountPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { readFromPage } from '@marketplace/core/page-state/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import {
  CHOSEN_QUANTITY,
  PRICE_PARTS,
} from '@marketplace/entities/listing/model';
import { FinanceStore } from '@marketplace/services/finance/data-access';
import { LoanQuestions } from '@marketplace/services/finance/ui';
import {
  LoanWish,
  PRICES,
  costOf,
  fitWish,
  planLoan,
  usualWish,
} from '@marketplace/services/finance/util';
import {
  MonthlyCostOptions,
  readMonthlyCostOptions,
} from '../monthly-cost-options';

/**
 * What the listing on this page costs a month, with everything somebody added to
 * it. It isn't there for things nobody lends money for.
 */
@Component({
  selector: 'services-monthly-cost-widget',
  imports: [AmountPipe, Button, LoanQuestions, MarketLink, TextPipe],
  templateUrl: './monthly-cost-widget.html',
  styleUrl: './monthly-cost-widget.scss',
  host: { '[hidden]': '!plan()' },
})
export class MonthlyCostWidget {
  private readonly widget = injectWidget<MonthlyCostOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readMonthlyCostOptions(this.widget.options);
  private readonly listing = inject(FinanceStore).listing(
    () => this.widget.context['listingId'],
  );
  private readonly quantity = readFromPage(CHOSEN_QUANTITY);
  private readonly parts = readFromPage(PRICE_PARTS);

  private readonly price = computed(() => {
    const listing = this.listing.hasValue() ? this.listing.value() : undefined;
    if (!listing) return undefined;
    const pieces = this.quantity() ?? 1;
    const added = this.parts().reduce(
      (sum, { amount, per }) =>
        sum + amount.amount * (per === 'piece' ? pieces : 1),
      0,
    );
    return Math.round(listing.price.amount * pieces + added);
  });
  private readonly changed = signal<Partial<LoanWish>>({});
  protected readonly wish = computed(() => {
    const price = this.price();
    if (!price || price < PRICES.from) return undefined;
    const usual = usualWish(price);
    return fitWish({
      ...usual,
      down: (price * this.options.down) / 100,
      months: this.options.months || usual.months,
      ...this.changed(),
    });
  });
  protected readonly plan = computed(() => {
    const wish = this.wish();
    if (!wish) return undefined;
    const { chosen, payments } = planLoan({
      ...wish,
      lender: '',
      way: 'equal',
      extra: 0,
    });
    return (
      chosen && { bank: chosen.lender.name, monthly: costOf(payments).monthly }
    );
  });
  protected readonly calculator = computed(() => ({
    ...this.wish(),
    listing: this.widget.context['listingId'],
  }));

  protected change(changes: Partial<LoanWish>): void {
    this.changed.update((before) => ({ ...before, ...changes }));
  }
}
