import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ContractRow } from '@marketplace/entities/contract/ui';
import { AwardsStore } from '@marketplace/sourcing/awards/data-access';
import {
  AwaitingSignOffOptions,
  readAwaitingSignOffOptions,
} from '../awaiting-sign-off-options';

/** Awards that still need a signature. */
@Component({
  selector: 'sourcing-awaiting-sign-off-widget',
  imports: [
    Arrangement,
    ContractRow,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './awaiting-sign-off-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((contracts.hasValue() && !contracts.value().items.length))`,
  },
})
export class AwaitingSignOffWidget {
  private readonly widget = injectWidget<AwaitingSignOffOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(AwardsStore);
  protected readonly options = readAwaitingSignOffOptions(this.widget.options);
  protected readonly contracts = this.store.contracts(() => ({
    sort: 'startsAt',
    filters: { status: 'review' },
    pageSize: this.options.count,
  }));
}
