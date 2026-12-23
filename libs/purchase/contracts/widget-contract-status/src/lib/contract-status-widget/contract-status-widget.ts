import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ContractsStore } from '@marketplace/purchase/contracts/data-access';
import { ContractState } from '@marketplace/purchase/contracts/ui';
import { contractState } from '@marketplace/purchase/contracts/util';
import { CONTRACT_STATUS } from '../contract-status-options';

/**
 * Whether somebody still has to sign for what they bought. For the order on the
 * page, or else for their newest.
 */
@Component({
  selector: 'purchase-contract-status-widget',
  imports: [
    Button,
    ContractState,
    EmptyState,
    ErrorMessage,
    LoadingState,
    MarketLink,
    TextPipe,
  ],
  template: `
    @if (!label) {
      <h2>{{ options.title | text }}</h2>
    }
    @if (contract.hasValue()) {
      @let shown = contract.value();
      <p>{{ shown.items[0]?.name }}</p>
      <purchase-contract-state [contract]="shown" />
      <a
        dsButton
        [variant]="isYourTurn() ? 'primary' : 'secondary'"
        [coreMarketLink]="'purchase/contracts/' + shown.id"
        >{{
          (isYourTurn() ? 'Read and sign it' : 'Read the contract') | text
        }}</a
      >
    } @else if (isEmpty()) {
      <ds-empty-state
        [heading]="'You have no contracts yet' | text"
        [level]="3"
      />
    } @else if (contract.error() ?? newest.error()) {
      <core-error-message
        message="We couldn’t load your contract"
        (retry)="retry()"
      />
    } @else {
      <ds-loading-state like="card" [label]="'Loading' | text" />
    }
  `,
  styles: `
    :host {
      display: grid;
      justify-items: start;
      gap: calc(var(--space) * 4);
    }
    :host([hidden]) {
      display: none;
    }
    h2,
    p {
      margin: 0;
    }
    h2 {
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
    p {
      font-weight: 600;
    }
    purchase-contract-state {
      justify-self: stretch;
    }
  `,
  host: { '[hidden]': "options.whenEmpty === 'hide' && isEmpty()" },
})
export class ContractStatusWidget {
  private readonly widget = injectWidget();
  private readonly store = inject(ContractsStore);
  protected readonly label = this.widget.label;
  protected readonly options = CONTRACT_STATUS.read(this.widget.options);

  /** The one on the page. */
  private readonly given = this.widget.context['orderId'] || undefined;
  protected readonly newest = this.store.newest(() => !this.given);
  private readonly orderId = computed(() =>
    this.newest.hasValue() ? this.newest.value().items[0]?.id : this.given,
  );
  protected readonly contract = this.store.contract(this.orderId);
  protected readonly isEmpty = computed(
    () => this.newest.hasValue() && !this.orderId(),
  );
  protected readonly isYourTurn = computed(() => {
    const contract = this.contract.hasValue()
      ? this.contract.value()
      : undefined;
    return contract && contractState(contract, contract.side) === 'your-turn';
  });

  protected retry(): void {
    if (this.newest.error()) this.newest.reload();
    else this.contract.reload();
  }
}
