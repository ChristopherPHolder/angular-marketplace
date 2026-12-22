import { Component, computed, inject, signal } from '@angular/core';
import { Actions } from '@marketplace/core/actions/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { RecommendationsStore } from '@marketplace/discovery/recommendations/data-access';
import { Listing } from '@marketplace/entities/listing/model';
import { sumMoney } from '@marketplace/toolkit/money';
import { BoughtTogetherBundle } from '../bought-together-bundle/bought-together-bundle';
import { BoughtTogetherEquation } from '../bought-together-equation/bought-together-equation';
import { BoughtTogetherList } from '../bought-together-list/bought-together-list';
import {
  BoughtTogetherOptions,
  readBoughtTogetherOptions,
} from '../bought-together-options';
import { BoughtTogetherSkeleton } from '../bought-together-skeleton/bought-together-skeleton';

/**
 * What others buy with it: choose what you need, and put all of it in the bag
 * at once.
 */
@Component({
  selector: 'discovery-bought-together-widget',
  imports: [
    BoughtTogetherBundle,
    BoughtTogetherEquation,
    BoughtTogetherList,
    BoughtTogetherSkeleton,
    EmptyState,
    ErrorMessage,
    TextPipe,
  ],
  templateUrl: './bought-together-widget.html',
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
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && (!listingId || (one.hasValue() && listings.hasValue() && together().length < 2))`,
  },
})
export class BoughtTogetherWidget {
  private readonly widget = injectWidget<BoughtTogetherOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(RecommendationsStore);
  private readonly actions = inject(Actions);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly design = this.widget.design ?? 'equation';
  protected readonly options = readBoughtTogetherOptions(this.widget.options);
  protected readonly one = this.store.one(() => this.listingId);
  protected readonly listings = this.store.list(() => {
    const listing = this.one.hasValue() ? this.one.value() : undefined;
    return (
      listing && {
        filters: { categoryId: listing.categoryId, status: 'live' },
        pageSize: this.options.count + 1,
      }
    );
  });
  /** The one of the page first. */
  protected readonly together = computed((): readonly Listing[] => {
    const one = this.one.hasValue() ? this.one.value() : undefined;
    if (!one) return [];
    const all = this.listings.hasValue()
      ? (this.listings.value()?.items ?? [])
      : [];
    const others = all.filter(
      ({ id, saleMode }) => id !== one.id && saleMode === 'fixed-price',
    );
    return [one, ...others.slice(0, this.options.count)];
  });
  protected readonly leftOut = signal<readonly string[]>([]);
  protected readonly chosen = computed(() =>
    this.together().filter(({ id }) => !this.leftOut().includes(id)),
  );
  protected readonly total = computed(() => {
    const [{ price }] = this.together();
    return sumMoney(
      this.chosen().map((listing) => listing.price),
      price.currency,
    );
  });
  protected readonly canBuy = computed(() =>
    this.actions.isAvailable('bag.add'),
  );

  protected toggle(id: string): void {
    this.leftOut.update((ids) =>
      ids.includes(id) ? ids.filter((one) => one !== id) : [...ids, id],
    );
  }

  protected async addAll(): Promise<void> {
    for (const { id } of this.chosen()) {
      await this.actions.run({ name: 'bag.add', params: { listingId: id } });
    }
  }
}
