import { Component, computed, inject, signal } from '@angular/core';
import { Attempt } from '@marketplace/core/errors/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Session } from '@marketplace/core/session/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Icon } from '@marketplace/design-system/icon';
import { PaymentsStore } from '@marketplace/purchase/payments/data-access';
import { DepositOptions, readDepositOptions } from '../deposit-options';

/** Keeps something for a buyer who can’t pay all of it yet. */
@Component({
  selector: 'purchase-deposit-widget',
  imports: [Button, EmptyState, Icon, TextPipe],
  template: `@if (!listingId) {
      <ds-empty-state
        [heading]="'Open a listing to see this' | text"
        [level]="3"
      />
    } @else {
      @if (isAvailable()) {
        <div class="view">
          <button
            type="button"
            dsButton
            size="large"
            wide
            [loading]="working.isBusy()"
            (click)="press()"
          >
            <ds-icon name="lock" /> {{ label() | text }}
          </button>
          <p>{{ options.text | text }}</p>
        </div>
      }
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
  host: { '[hidden]': `options.whenEmpty === 'hide' && (!listingId)` },
})
export class DepositWidget {
  private readonly widget = injectWidget<DepositOptions>();
  protected readonly listingId = this.widget.context['listingId'];
  private readonly store = inject(PaymentsStore);
  private readonly session = inject(Session);
  private readonly listing = this.store.listing(() => this.listingId);
  protected readonly options = readDepositOptions(this.widget.options);
  protected readonly working = new Attempt();
  private readonly isDone = signal(false);
  protected readonly label = computed(() =>
    this.isDone() ? 'It is yours for seven days' : this.options.title,
  );
  protected readonly isAvailable = computed(() => this.listing.hasValue());

  protected async press(): Promise<void> {
    const isDone = await this.working.run(async () => {
      const { price } = this.listing.value() ?? {
        price: { amount: 0, currency: 'EUR' },
      };
      await this.store.add({
        payerId: this.session.user()?.id ?? '',
        purpose: 'deposit',
        amount: { ...price, amount: Math.round(price.amount / 10) },
        method: 'card',
        methodText: 'The card you used last',
      });
    });
    this.isDone.set(isDone);
  }
}
