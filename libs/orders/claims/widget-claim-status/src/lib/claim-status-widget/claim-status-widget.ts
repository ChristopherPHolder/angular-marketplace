import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ClaimsStore } from '@marketplace/orders/claims/data-access';
import {
  ClaimStatusOptions,
  readClaimStatusOptions,
} from '../claim-status-options';
import { ClaimStatusView } from '../claim-status-view/claim-status-view';

/** Somebody’s newest claim, and who has to do something now. */
@Component({
  selector: 'orders-claim-status-widget',
  imports: [ClaimStatusView, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (claims.hasValue()) {
      @if (!claims.value().items.length) {
        <ds-empty-state
          [heading]="'You have no claims. Good' | text"
          [level]="3"
        />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <orders-claim-status-view [one]="claims.value().items[0]" />
      }
    } @else if (claims.error()) {
      <core-error-message
        message="We couldn’t load the claims"
        (retry)="claims.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((claims.hasValue() && !claims.value().items.length))`,
  },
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
