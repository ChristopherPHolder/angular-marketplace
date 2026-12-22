import { Component, computed, inject, signal } from '@angular/core';
import { Actions } from '@marketplace/core/actions/util';
import { Attempt } from '@marketplace/core/errors/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readFromPage } from '@marketplace/core/page-state/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import {
  CHOSEN_QUANTITY,
  CHOSEN_VARIANT,
  chosenVariant,
} from '@marketplace/entities/listing/model';
import { CheckoutStore } from '@marketplace/purchase/checkout/data-access';
import {
  ExpressCheckoutOptions,
  readExpressCheckoutOptions,
} from '../express-checkout-options';

/**
 * Straight to paying, for who has made up their mind. From a listing, it goes
 * into the bag first.
 */
@Component({
  selector: 'purchase-express-checkout-widget',
  imports: [Button, Icon, TextPipe],
  template: `@if (isAvailable()) {
    <div class="view">
      <button
        type="button"
        dsButton
        size="large"
        wide
        [loading]="working.isBusy()"
        (click)="press()"
      >
        <ds-icon name="credit-card" /> {{ label() | text }}
      </button>
      <p>{{ options.text | text }}</p>
    </div>
  }`,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    .view {
      display: block;
      max-inline-size: 28rem;
    }
    p {
      margin: calc(var(--space) * 2) 0 0;
      color: var(--color-text-muted);
      font-size: 0.875rem;
      text-align: center;
    }
  `,
})
export class ExpressCheckoutWidget {
  private readonly widget = injectWidget<ExpressCheckoutOptions>();
  private readonly store = inject(CheckoutStore);
  private readonly actions = inject(Actions);
  private readonly listing = this.store.listing(
    () => this.widget.context['listingId'],
  );
  private readonly chosen = readFromPage(CHOSEN_VARIANT);
  private readonly howMany = readFromPage(CHOSEN_QUANTITY);
  protected readonly options = readExpressCheckoutOptions(this.widget.options);
  protected readonly working = new Attempt();
  private readonly isDone = signal(false);
  protected readonly label = computed(() =>
    this.isDone() ? 'Buy it now' : this.options.title,
  );
  protected readonly isAvailable = computed(() =>
    this.actions.isAvailable('checkout.start'),
  );

  protected async press(): Promise<void> {
    const isDone = await this.working.run(async () => {
      const listingId = this.widget.context['listingId'];
      const listing = this.listing.hasValue()
        ? this.listing.value()
        : undefined;
      const variant = chosenVariant(listing, this.chosen())?.id;
      const quantity = this.howMany();
      if (listingId) {
        await this.actions.run({
          name: 'bag.add',
          params: {
            listingId,
            ...(quantity && { quantity: String(quantity) }),
            ...(variant && { variant }),
          },
        });
      }
      await this.actions.run({ name: 'checkout.start', params: {} });
    });
    this.isDone.set(isDone);
  }
}
