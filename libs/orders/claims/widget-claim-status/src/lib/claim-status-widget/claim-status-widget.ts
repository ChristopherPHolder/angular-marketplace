import { Component, inject } from '@angular/core';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { ClaimsStore } from '@marketplace/orders/claims/data-access';
import {
  ClaimStatusOptions,
  readClaimStatusOptions,
} from '../claim-status-options';
import { ClaimStatusView } from '../claim-status-view/claim-status-view';

/** Somebody’s newest claim, and who has to do something now. */
@Component({
  selector: 'orders-claim-status-widget',
  imports: [ClaimStatusView, WidgetFrame],
  template: `
    <core-widget-frame
      [of]="claims"
      [heading]="label ? '' : options.title"
      [isEmpty]="claims.hasValue() && !claims.value().items.length"
      empty="You have no claims. Good"
      [whenEmpty]="options.whenEmpty"
      failure="We couldn’t load the claims"
      like="card"
    >
      <ng-template>
        <orders-claim-status-view [one]="claims.value()!.items[0]" />
      </ng-template>
    </core-widget-frame>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
})
export class ClaimStatusWidget {
  private readonly widget = injectWidget<ClaimStatusOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ClaimsStore);
  private readonly orderId = this.widget.context['orderId'];
  protected readonly options = readClaimStatusOptions(this.widget.options);
  protected readonly claims = this.store.list(() => ({
    sort: '-openedAt',
    filters: { ...(this.orderId && { orderId: this.orderId }) },
    pageSize: 1,
  }));
}
