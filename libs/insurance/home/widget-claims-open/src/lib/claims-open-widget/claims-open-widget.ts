import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ClaimRow } from '@marketplace/entities/claim/ui';
import { HomeStore } from '@marketplace/insurance/home/data-access';
import {
  ClaimsOpenOptions,
  readClaimsOpenOptions,
} from '../claims-open-options';

/** Claims that wait for an answer. */
@Component({
  selector: 'insurance-claims-open-widget',
  imports: [
    Arrangement,
    ClaimRow,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './claims-open-widget.html',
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
export class ClaimsOpenWidget {
  private readonly widget = injectWidget<ClaimsOpenOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(HomeStore);
  protected readonly options = readClaimsOpenOptions(this.widget.options);
  protected readonly claims = this.store.claims(() => ({
    sort: 'answerBy',
    filters: { status: 'open' },
    pageSize: this.options.count,
  }));
}
