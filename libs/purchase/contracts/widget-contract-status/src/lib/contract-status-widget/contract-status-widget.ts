import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { ContractsStore } from '@marketplace/purchase/contracts/data-access';
import {
  ContractStatusOptions,
  readContractStatusOptions,
} from '../contract-status-options';
import { ContractStatusSkeleton } from '../contract-status-skeleton/contract-status-skeleton';
import { ContractStatusView } from '../contract-status-view/contract-status-view';

/** How far the contract about somebody’s newest order is. */
@Component({
  selector: 'purchase-contract-status-widget',
  imports: [
    ContractStatusSkeleton,
    ContractStatusView,
    EmptyState,
    ErrorMessage,
    TextPipe,
  ],
  template: `@if (orders.hasValue()) {
      @if (!orders.value().items.length) {
        <ds-empty-state
          [heading]="'You have no contracts yet' | text"
          [level]="3"
        />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <purchase-contract-status-view [one]="orders.value().items[0]" />
      }
    } @else if (orders.error()) {
      <core-error-message
        message="We couldn’t load the orders"
        (retry)="orders.reload()"
      />
    } @else {
      <purchase-contract-status-skeleton />
    }`,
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
    '[hidden]': `options.whenEmpty === 'hide' && ((orders.hasValue() && !orders.value().items.length))`,
  },
})
export class ContractStatusWidget {
  private readonly widget = injectWidget<ContractStatusOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ContractsStore);
  protected readonly options = readContractStatusOptions(this.widget.options);
  protected readonly orders = this.store.list(() => ({
    sort: '-placedAt',
    pageSize: 1,
  }));
}
