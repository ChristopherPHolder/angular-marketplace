import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { SourceConnectionRow } from '@marketplace/entities/source-connection/ui';
import { SingleSignOnStore } from '@marketplace/identity/single-sign-on/data-access';
import {
  FailingProviderOptions,
  readFailingProviderOptions,
} from '../failing-provider-options';

/** Sign-in providers that do not answer. */
@Component({
  selector: 'identity-failing-provider-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    SourceConnectionRow,
    TextPipe,
  ],
  templateUrl: './failing-provider-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((sourceConnections.hasValue() && !sourceConnections.value().items.length))`,
  },
})
export class FailingProviderWidget {
  private readonly widget = injectWidget<FailingProviderOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(SingleSignOnStore);
  protected readonly options = readFailingProviderOptions(this.widget.options);
  protected readonly sourceConnections = this.store.list(() => ({
    sort: '-lastRunAt',
    filters: { status: 'failing' },
    pageSize: this.options.count,
  }));
}
