import { Component, inject } from '@angular/core';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { PayoutsStore } from '@marketplace/earnings/payouts/data-access';
import {
  NextPayoutOptions,
  readNextPayoutOptions,
} from '../next-payout-options';
import { NextPayoutView } from '../next-payout-view/next-payout-view';

/** The next money that goes out to the seller, and how far it is. */
@Component({
  selector: 'earnings-next-payout-widget',
  imports: [NextPayoutView, WidgetFrame],
  template: `
    <core-widget-frame
      [of]="payouts"
      [heading]="label ? '' : options.title"
      [isEmpty]="payouts.hasValue() && !payouts.value().items.length"
      empty="No payout is planned"
      [whenEmpty]="options.whenEmpty"
      failure="We couldn’t load the payouts"
      like="card"
    >
      <ng-template>
        <earnings-next-payout-view [one]="payouts.value()!.items[0]" />
      </ng-template>
    </core-widget-frame>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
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
