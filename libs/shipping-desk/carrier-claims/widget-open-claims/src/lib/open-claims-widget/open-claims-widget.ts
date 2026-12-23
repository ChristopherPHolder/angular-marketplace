import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ClaimRow } from '@marketplace/entities/claim/ui';
import { CarrierClaimsStore } from '@marketplace/shipping-desk/carrier-claims/data-access';
import {
  OpenClaimsOptions,
  readOpenClaimsOptions,
} from '../open-claims-options';

/** Claims against carriers that run. */
@Component({
  selector: 'shipping-desk-open-claims-widget',
  imports: [
    Arrangement,
    ClaimRow,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './open-claims-widget.html',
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
export class OpenClaimsWidget {
  private readonly widget = injectWidget<OpenClaimsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(CarrierClaimsStore);
  protected readonly options = readOpenClaimsOptions(this.widget.options);
  protected readonly claims = this.store.list(() => ({
    sort: 'openedAt',
    filters: { status: 'open' },
    pageSize: this.options.count,
  }));
}
