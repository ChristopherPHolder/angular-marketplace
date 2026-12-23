import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { PayoutsStore } from '@marketplace/earnings/payouts/data-access';
import {
  NextPayoutOptions,
  readNextPayoutOptions,
} from '../next-payout-options';
import { NextPayoutView } from '../next-payout-view/next-payout-view';

/** The next money that goes out to the seller, and how far it is. */
@Component({
  selector: 'earnings-next-payout-widget',
  imports: [EmptyState, ErrorMessage, LoadingState, NextPayoutView, TextPipe],
  template: `@if (payouts.hasValue()) {
      @if (!payouts.value().items.length) {
        <ds-empty-state [heading]="'No payout is planned' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <earnings-next-payout-view [one]="payouts.value().items[0]" />
      }
    } @else if (payouts.error()) {
      <core-error-message
        message="We couldn’t load the payouts"
        (retry)="payouts.reload()"
      />
    } @else {
      <ds-loading-state like="card" [label]="'Loading' | text" />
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
    '[hidden]': `options.whenEmpty === 'hide' && ((payouts.hasValue() && !payouts.value().items.length))`,
  },
})
export class NextPayoutWidget {
  private readonly widget = injectWidget<NextPayoutOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PayoutsStore);
  protected readonly options = readNextPayoutOptions(this.widget.options);
  protected readonly payouts = this.store.list(() => ({
    sort: '-createdAt',
    pageSize: 1,
  }));
}
