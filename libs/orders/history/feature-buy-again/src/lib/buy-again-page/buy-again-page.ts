import { Component, computed, inject, signal } from '@angular/core';
import { Actions } from '@marketplace/core/actions/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { ListEmpty } from '@marketplace/core/tables/ui';
import { Button } from '@marketplace/design-system/button';
import { SearchField } from '@marketplace/design-system/search-field';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { HistoryStore } from '@marketplace/orders/history/data-access';
import { boughtBefore } from '@marketplace/orders/history/util';
import { indexBy, toggleItem } from '@marketplace/toolkit/collections';
import { sumMoney } from '@marketplace/toolkit/money';
import { BuyAgainItem } from '../buy-again-item/buy-again-item';

/** What somebody bought before, once each, to fill a bag with in one go. */
@Component({
  selector: 'orders-buy-again-page',
  imports: [
    Button,
    BuyAgainItem,
    ErrorMessage,
    ListEmpty,
    LoadingState,
    MoneyPipe,
    PageHeading,
    PageLayout,
    SearchField,
    Slot,
    TextPipe,
  ],
  templateUrl: './buy-again-page.html',
  styleUrl: './buy-again-page.scss',
})
export class BuyAgainPage {
  private readonly store = inject(HistoryStore);
  private readonly actions = inject(Actions);

  protected readonly orders = this.store.list(() => ({
    sort: '-placedAt',
    pageSize: 100,
  }));
  private readonly all = computed(() =>
    this.orders.hasValue() ? boughtBefore(this.orders.value().items) : [],
  );
  private readonly listings = this.store.listings(() =>
    this.all().map(({ listingId }) => listingId),
  );
  protected readonly byId = computed(() =>
    indexBy(
      this.listings.hasValue() ? this.listings.value() : [],
      ({ id }) => id,
    ),
  );

  protected readonly words = signal('');
  protected readonly items = computed(() => {
    const words = this.words().trim().toLowerCase();
    return this.all().filter(({ last }) =>
      last.listingName.toLowerCase().includes(words),
    );
  });

  protected readonly chosen = signal<readonly string[]>([]);
  private readonly quantities = signal<Readonly<Record<string, number>>>({});
  protected readonly sum = computed(() => {
    const chosen = this.chosen().flatMap((id) => {
      const price = this.byId().get(id)?.price;
      return price
        ? [{ ...price, amount: price.amount * this.quantityOf(id) }]
        : [];
    });
    return chosen.length ? sumMoney(chosen, chosen[0].currency) : undefined;
  });

  constructor() {
    describePage(() => ({ title: 'Buy again', isPrivate: true }));
  }

  protected toggle(id: string): void {
    this.chosen.update((chosen) => toggleItem(chosen, id));
  }

  protected setQuantity(id: string, quantity: number): void {
    this.quantities.update((all) => ({ ...all, [id]: quantity }));
  }

  /** One after the other: the bag counts what is in it already. */
  protected async addChosen(): Promise<void> {
    for (const listingId of this.chosen()) {
      const quantity = String(this.quantityOf(listingId));
      await this.actions.run({
        name: 'bag.add',
        params: { listingId, quantity },
      });
    }
    this.chosen.set([]);
  }

  private quantityOf(id: string): number {
    const before = this.all().find(({ listingId }) => listingId === id);
    return this.quantities()[id] ?? before?.last.quantity ?? 1;
  }
}
